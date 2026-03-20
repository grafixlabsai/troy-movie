import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useQuiz } from '../../store/quizStore';
import { useGemini } from '../../hooks/useGemini';
import ChatBubble from '../ui/ChatBubble';
import '../../styles/dialogue.css';

const AI_QUESTION_LIMIT = 10;

export default function DialogueScreen() {
  const { state, dispatch } = useQuiz();
  const { initiateDialogue, sendMessage, endDialogue, cleanup } = useGemini();
  const [input, setInput] = useState('');
  const [isEnding, setIsEnding] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const placeholderAdded = useRef(false);

  // Count AI messages (questions) — only non-empty assistant messages
  const aiMessageCount = state.dialogueMessages.filter(
    (m) => m.role === 'assistant' && m.content.length > 0
  ).length;
  const dialogueFulfilled = aiMessageCount >= AI_QUESTION_LIMIT;

  const isStreaming =
    state.dialogueMessages.length > 0 &&
    state.dialogueMessages[state.dialogueMessages.length - 1].role === 'assistant' &&
    state.dialogueMessages[state.dialogueMessages.length - 1].content === '';
  const lastMessage = state.dialogueMessages[state.dialogueMessages.length - 1];

  const canSend = input.trim() && !isStreaming && !isEnding;
  // Can end after the AI question limit is reached
  const canEnd = dialogueFulfilled && !isEnding && !state.dialogueComplete;

  // Initiate dialogue on mount — StrictMode safe.
  // Ref guards placeholder addition (once), stream restarts on each effect invocation.
  useEffect(() => {
    if (!state.gradingResult || state.dialogueComplete) return;
    if (state.dialogueMessages.length > 1) return; // already in conversation

    // Add empty assistant placeholder only once (ref survives StrictMode remount)
    if (!placeholderAdded.current) {
      placeholderAdded.current = true;
      dispatch({
        type: 'ADD_DIALOGUE_MESSAGE',
        message: {
          id: `assistant-${Date.now()}`,
          role: 'assistant',
          content: '',
          timestamp: Date.now(),
        },
      });
    }

    // (Re)start the stream — handles StrictMode abort + retry
    initiateDialogue();
    return () => cleanup();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.gradingResult]);

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [state.dialogueMessages, lastMessage?.content]);

  const handleSend = () => {
    if (!canSend) return;
    sendMessage(input.trim());
    setInput('');
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleEnd = async () => {
    setIsEnding(true);
    await endDialogue();
  };

  return (
    <div className="dialogue">
      <div className="dialogue__header">
        <div className="dialogue__header-left">
          <span className="dialogue__teacher-icon">&#127979;</span>
          <h2 className="dialogue__title">Socratic Discussion</h2>
        </div>
        <span className="dialogue__counter">
          {aiMessageCount} / {AI_QUESTION_LIMIT} Questions
        </span>
      </div>

      <div className="dialogue__messages">
        {state.dialogueMessages.map((msg, i) => (
          <ChatBubble
            key={msg.id}
            role={msg.role}
            content={msg.content}
            isStreaming={
              msg.role === 'assistant' &&
              i === state.dialogueMessages.length - 1 &&
              msg.content.length > 0 &&
              !state.dialogueComplete &&
              i > 0
            }
          />
        ))}

        {/* Show completion notice when 10 AI questions reached */}
        {dialogueFulfilled && !state.dialogueComplete && (
          <motion.div
            className="dialogue__complete-notice"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <p className="dialogue__complete-title">Discussion Complete!</p>
            <p className="dialogue__complete-text">
              You've answered all {AI_QUESTION_LIMIT} discussion questions. You can
              continue chatting to further demonstrate your knowledge, or end the
              discussion to see your final review.
            </p>
            <button className="dialogue__end-btn-prominent" onClick={handleEnd}>
              End Discussion &amp; See Review
            </button>
          </motion.div>
        )}

        {state.aiError && (
          <div className="dialogue__ai-error">
            {state.aiError}
            <br />
            <button
              style={{ marginTop: 8, color: 'inherit', textDecoration: 'underline', background: 'none' }}
              onClick={() => dispatch({ type: 'CLEAR_AI_ERROR' })}
            >
              Dismiss
            </button>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      <div className="dialogue__input-area">
        <textarea
          className="dialogue__textarea"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={
            state.dialogueComplete
              ? 'Discussion ended'
              : dialogueFulfilled
              ? 'Continue discussing or end the discussion...'
              : 'Type your thoughts...'
          }
          rows={1}
          disabled={isEnding || state.dialogueComplete}
        />
        <button
          className="dialogue__send-btn"
          onClick={handleSend}
          disabled={!canSend || state.dialogueComplete}
        >
          Send
        </button>
        {canEnd && (
          <button className="dialogue__end-btn" onClick={handleEnd}>
            End Discussion
          </button>
        )}
      </div>

      <AnimatePresence>
        {isEnding && (
          <motion.div
            className="dialogue__loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <p className="dialogue__loading-text">
              Your teacher is writing your assessment...
            </p>
            <div className="dialogue__loading-dots">
              <span className="dialogue__loading-dot" />
              <span className="dialogue__loading-dot" />
              <span className="dialogue__loading-dot" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
