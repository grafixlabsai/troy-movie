import { motion } from 'framer-motion';
import { useQuiz } from '../../store/quizStore';

interface AnswerInputProps {
  questionId: number;
}

export default function AnswerInput({ questionId }: AnswerInputProps) {
  const { state, dispatch } = useQuiz();
  const value = state.answers[questionId] ?? '';

  return (
    <motion.div
      className="answer-input"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2, duration: 0.3 }}
    >
      <textarea
        className="answer-input__textarea"
        placeholder="Write your answer here..."
        value={value}
        onChange={(e) =>
          dispatch({
            type: 'SET_ANSWER',
            questionId,
            answer: e.target.value,
          })
        }
        rows={4}
      />
    </motion.div>
  );
}
