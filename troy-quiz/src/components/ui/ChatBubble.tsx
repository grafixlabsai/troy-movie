import { motion } from 'framer-motion';

interface ChatBubbleProps {
  role: 'assistant' | 'user';
  content: string;
  isStreaming?: boolean;
}

export default function ChatBubble({ role, content, isStreaming }: ChatBubbleProps) {
  const isAssistant = role === 'assistant';

  return (
    <motion.div
      className={`chat-bubble chat-bubble--${role}`}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      {isAssistant && (
        <div className="chat-bubble__avatar">&#127979;</div>
      )}
      <div className="chat-bubble__content">
        {isAssistant && <span className="chat-bubble__label">Teacher</span>}
        <p className="chat-bubble__text">
          {content}
          {isStreaming && <span className="chat-bubble__cursor">&#9646;</span>}
        </p>
      </div>
    </motion.div>
  );
}
