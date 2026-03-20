import { useState } from 'react';
import { motion } from 'framer-motion';
import { useQuiz } from '../../store/quizStore';
import { questions, sections } from '../../data/quizData';
import LottiePlayer from '../ui/LottiePlayer';
import '../../styles/results.css';

export default function ResultsScreen() {
  const { state, dispatch } = useQuiz();
  const [showAnswerKey, setShowAnswerKey] = useState(false);

  const answeredCount = Object.values(state.answers).filter(
    (a) => a.trim().length > 0
  ).length;

  return (
    <div className="results">
      {/* Celebration */}
      <motion.div
        className="results__celebration"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="results__lottie">
          <LottiePlayer path="/lottie/trophy.json" loop={false} />
        </div>
        <h1 className="results__title">Quest Complete!</h1>
        <p className="results__subtitle">
          You've journeyed through ancient Troy and explored Homer's world.
          Review your answers below!
        </p>
      </motion.div>

      {/* Stats */}
      <motion.div
        className="results__stats"
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <div className="results__stat">
          <div className="results__stat-value">{answeredCount}</div>
          <div className="results__stat-label">Answered</div>
        </div>
        <div className="results__stat">
          <div className="results__stat-value">{questions.length}</div>
          <div className="results__stat-label">Total</div>
        </div>
        <div className="results__stat">
          <div className="results__stat-value">{sections.length}</div>
          <div className="results__stat-label">Sections</div>
        </div>
      </motion.div>

      {/* Review */}
      <div className="results__review">
        <div className="results__review-header">
          <h2 className="results__review-title">Your Answers</h2>
          <button
            className="results__toggle-key"
            onClick={() => setShowAnswerKey(!showAnswerKey)}
          >
            {showAnswerKey ? 'Hide' : 'Show'} Parent Answer Key
          </button>
        </div>

        {questions.map((q, i) => {
          const answer = state.answers[q.id] ?? '';

          return (
            <motion.div
              key={q.id}
              className="review-card"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.03 }}
            >
              <div className="review-card__question-num">
                Question {q.id}
              </div>
              <p className="review-card__question">{q.text}</p>

              {q.sourceQuote && (
                <div className="review-card__source">
                  <p className="review-card__source-text">
                    "{q.sourceQuote.text}"
                  </p>
                  <span className="review-card__source-attr">
                    — {q.sourceQuote.source}
                  </span>
                </div>
              )}

              <div className="review-card__answer-label">Your Answer</div>
              <div
                className={`review-card__answer ${
                  !answer.trim() ? 'review-card__answer--empty' : ''
                }`}
              >
                {answer.trim() || 'No answer provided'}
              </div>

              {showAnswerKey && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  transition={{ duration: 0.25 }}
                >
                  <div className="review-card__parent-label">
                    Parent Answer Key
                  </div>
                  <div className="review-card__parent-answer">
                    {q.parentAnswer}
                  </div>
                </motion.div>
              )}
            </motion.div>
          );
        })}
      </div>

      {/* Actions */}
      <div className="results__actions">
        <button
          className="results__btn results__btn--restart"
          onClick={() => dispatch({ type: 'RESTART' })}
        >
          Start Over
        </button>
        <button
          className="results__btn results__btn--print"
          onClick={() => window.print()}
        >
          Print Answers
        </button>
      </div>
    </div>
  );
}
