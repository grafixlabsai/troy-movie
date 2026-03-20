import { motion } from 'framer-motion';
import { useQuiz } from '../../store/quizStore';
import { questions, getSectionForQuestion } from '../../data/quizData';

export default function ProgressBar() {
  const { state } = useQuiz();
  const current = state.currentIndex + 1;
  const total = questions.length;
  const pct = (current / total) * 100;
  const question = questions[state.currentIndex];
  const section = question ? getSectionForQuestion(question.id) : undefined;

  return (
    <div className="progress">
      <div className="progress__bar-track">
        <motion.div
          className="progress__bar-fill"
          initial={false}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
        />
      </div>
      <div className="progress__label">
        <span className="progress__section">{section?.title ?? ''}</span>
        <span>
          {current} / {total}
        </span>
      </div>
    </div>
  );
}
