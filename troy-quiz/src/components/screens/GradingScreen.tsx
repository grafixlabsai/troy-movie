import { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useQuiz } from '../../store/quizStore';
import { useGemini } from '../../hooks/useGemini';
import LottiePlayer from '../ui/LottiePlayer';
import '../../styles/grading.css';

const STATUS_MESSAGES = [
  'Your teacher is reading your answers...',
  'Hmm, interesting responses...',
  'Checking the ancient scrolls...',
  'Comparing with Homer\'s wisdom...',
  'Almost done grading...',
  'Your teacher is thinking carefully...',
  'Consulting the Oracle at Delphi...',
];

export default function GradingScreen() {
  const { state, dispatch } = useQuiz();
  const { startGrading } = useGemini();
  const [statusIndex, setStatusIndex] = useState(0);
  const [showComplete, setShowComplete] = useState(false);
  const hasStarted = useRef(false);
  const hasTransitioned = useRef(false);

  // Start grading on mount
  useEffect(() => {
    if (!hasStarted.current && !state.gradingResult && state.gradingInProgress) {
      hasStarted.current = true;
      startGrading();
    }
  }, [state.gradingResult, state.gradingInProgress, startGrading]);

  // Rotate status messages
  useEffect(() => {
    if (!state.gradingInProgress) return;
    const interval = setInterval(() => {
      setStatusIndex((i) => (i + 1) % STATUS_MESSAGES.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [state.gradingInProgress]);

  // Auto-advance to dialogue after showing "complete"
  useEffect(() => {
    if (state.gradingResult && !hasTransitioned.current) {
      hasTransitioned.current = true;
      setShowComplete(true);
      const timer = setTimeout(() => {
        dispatch({ type: 'GO_TO_DIALOGUE' });
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [state.gradingResult, dispatch]);

  const handleRetry = () => {
    hasStarted.current = false;
    hasTransitioned.current = false;
    setShowComplete(false);
    dispatch({ type: 'START_GRADING' });
  };

  return (
    <div className="grading">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        <LottiePlayer
          path="/lottie/scroll-reveal.json"
          loop
          autoplay
          className="grading__lottie"
        />
      </motion.div>

      <AnimatePresence mode="wait">
        {showComplete ? (
          <motion.h2
            key="complete"
            className="grading__complete"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
          >
            Grading Complete! &#10003;
          </motion.h2>
        ) : (
          <motion.h2
            key="grading"
            className="grading__title"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            Your Teacher is Grading
            <span className="grading__dots">
              <span className="grading__dot" />
              <span className="grading__dot" />
              <span className="grading__dot" />
            </span>
          </motion.h2>
        )}
      </AnimatePresence>

      {state.gradingInProgress && !state.gradingError && (
        <AnimatePresence mode="wait">
          <motion.p
            key={statusIndex}
            className="grading__status"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {STATUS_MESSAGES[statusIndex]}
          </motion.p>
        </AnimatePresence>
      )}

      {state.gradingError && (
        <motion.div
          className="grading__error"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <p className="grading__error-text">{state.gradingError}</p>
          <button className="grading__retry-btn" onClick={handleRetry}>
            Try Again
          </button>
        </motion.div>
      )}
    </div>
  );
}
