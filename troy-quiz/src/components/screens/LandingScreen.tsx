import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useQuiz } from '../../store/quizStore';
import { listSaves, loadSave } from '../../services/saves';
import type { SaveMeta } from '../../types/quiz';
import '../../styles/landing.css';

export default function LandingScreen() {
  const { dispatch } = useQuiz();
  const [showSaves, setShowSaves] = useState(false);
  const [saves, setSaves] = useState<SaveMeta[]>([]);
  const [loading, setLoading] = useState(false);
  const [loadingId, setLoadingId] = useState<string | null>(null);

  const handleNewExam = () => {
    dispatch({ type: 'RESTART' });
    dispatch({ type: 'GO_TO_QUIZ' });
  };

  const handleContinueExam = async () => {
    if (showSaves) {
      setShowSaves(false);
      return;
    }
    setLoading(true);
    try {
      const list = await listSaves();
      setSaves(list);
      setShowSaves(true);
    } catch (err) {
      console.error('Failed to list saves:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleLoadSave = async (id: string) => {
    setLoadingId(id);
    try {
      const saveFile = await loadSave(id);
      dispatch({ type: 'HYDRATE', state: saveFile.state });
    } catch (err) {
      console.error('Failed to load save:', err);
    } finally {
      setLoadingId(null);
    }
  };

  const formatDate = (iso: string) => {
    try {
      const d = new Date(iso);
      return d.toLocaleDateString(undefined, {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      });
    } catch {
      return iso;
    }
  };

  return (
    <div className="landing">
      <motion.div
        className="landing__badge"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        Movie Quiz
      </motion.div>

      <motion.h1
        className="landing__title"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.6 }}
      >
        Troy
        <span className="landing__title-accent">(2004)</span>
      </motion.h1>

      <motion.p
        className="landing__subtitle"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        A 25-question quest through plot, literature, and ancient philosophy.
        Answer in your own words — there are no wrong answers!
      </motion.p>

      <motion.div
        className="landing__info"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.65 }}
      >
        <div className="landing__info-item">
          <span className="landing__info-icon">&#9997;</span>
          28 Questions
        </div>
        <div className="landing__info-item">
          <span className="landing__info-icon">&#128218;</span>
          4 Sections + Bonus
        </div>
        <div className="landing__info-item">
          <span className="landing__info-icon">&#128161;</span>
          Hints Available
        </div>
      </motion.div>

      <motion.div
        className="landing__actions"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.8, type: 'spring', stiffness: 200, damping: 15 }}
      >
        <motion.button
          className="landing__start-btn"
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          onClick={handleNewExam}
        >
          New Exam &#9876;
        </motion.button>

        <motion.button
          className="landing__continue-btn"
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          onClick={handleContinueExam}
          disabled={loading}
        >
          {loading ? 'Loading...' : showSaves ? 'Hide Saves' : 'Continue Exam'}
        </motion.button>
      </motion.div>

      <AnimatePresence>
        {showSaves && (
          <motion.div
            className="landing__saves"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
          >
            {saves.length === 0 ? (
              <p className="landing__saves-empty">No saved exams found.</p>
            ) : (
              <ul className="landing__saves-list">
                {saves.map((save) => (
                  <li key={save.id} className="landing__save-item">
                    <div className="landing__save-info">
                      <span className="landing__save-date">
                        {formatDate(save.savedAt)}
                      </span>
                      <span className="landing__save-progress">
                        {save.answeredCount}/{save.totalQuestions} answered
                      </span>
                    </div>
                    <button
                      className="landing__save-load-btn"
                      onClick={() => handleLoadSave(save.id)}
                      disabled={loadingId === save.id}
                    >
                      {loadingId === save.id ? 'Loading...' : 'Load'}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <motion.p
        className="landing__quote"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
      >
        "We men are wretched things."
        <span className="landing__quote-author">— Homer, The Iliad</span>
      </motion.p>
    </div>
  );
}
