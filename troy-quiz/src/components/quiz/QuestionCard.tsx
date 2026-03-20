import { motion, AnimatePresence } from 'framer-motion';
import type { Question } from '../../types/quiz';
import { useQuiz } from '../../store/quizStore';
import AnswerInput from './AnswerInput';

interface QuestionCardProps {
  question: Question;
}

export default function QuestionCard({ question }: QuestionCardProps) {
  const { state, dispatch } = useQuiz();
  const hintVisible = state.hintsRevealed.has(question.id);

  return (
    <div className="question-card">
      <div className="question-card__number">Question {question.id}</div>
      <p className="question-card__text">{question.text}</p>

      {question.hint && (
        <>
          <button
            className="question-card__hint-btn"
            onClick={() =>
              dispatch({ type: 'TOGGLE_HINT', questionId: question.id })
            }
          >
            <span>&#9876;</span>
            {hintVisible ? 'Hide Hint' : 'Show Hint'}
          </button>

          <AnimatePresence>
            {hintVisible && (
              <motion.div
                className="question-card__hint"
                initial={{ opacity: 0, height: 0, marginBottom: 0 }}
                animate={{
                  opacity: 1,
                  height: 'auto',
                  marginBottom: 'var(--space-lg)',
                }}
                exit={{ opacity: 0, height: 0, marginBottom: 0 }}
                transition={{ duration: 0.25 }}
              >
                {question.hint}
              </motion.div>
            )}
          </AnimatePresence>
        </>
      )}

      {question.sourceQuote && (
        <div className="question-card__source">
          <p className="question-card__source-text">
            "{question.sourceQuote.text}"
          </p>
          <span className="question-card__source-attr">
            — {question.sourceQuote.source}
          </span>
        </div>
      )}

      <AnswerInput questionId={question.id} />
    </div>
  );
}
