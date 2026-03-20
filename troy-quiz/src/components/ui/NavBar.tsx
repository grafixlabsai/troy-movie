import { useQuiz } from '../../store/quizStore';
import '../../styles/navbar.css';

type NavSection = 'quiz' | 'dialogue' | 'final-results';

const SECTIONS: { key: NavSection; label: string }[] = [
  { key: 'quiz', label: 'Exam' },
  { key: 'dialogue', label: 'Discussion' },
  { key: 'final-results', label: 'Review' },
];

function getSectionIndex(screen: string): number {
  if (screen === 'quiz' || screen === 'grading') return 0;
  if (screen === 'dialogue') return 1;
  if (screen === 'final-results') return 2;
  return 0;
}

export default function NavBar() {
  const { state, dispatch } = useQuiz();

  const currentIndex = getSectionIndex(state.screen);
  const hasGradingResult = !!state.gradingResult;
  const isDialogueComplete = !!state.dialogueComplete;

  const isUnlocked = (key: NavSection): boolean => {
    if (key === 'quiz') return true;
    if (key === 'dialogue') return hasGradingResult;
    if (key === 'final-results') return isDialogueComplete && !!state.finalAssessment;
    return false;
  };

  const navigateTo = (key: NavSection) => {
    if (!isUnlocked(key)) return;
    if (key === 'quiz') {
      if (state.screen !== 'quiz') dispatch({ type: 'GO_TO_QUIZ' });
    } else if (key === 'dialogue') {
      dispatch({ type: 'GO_TO_DIALOGUE' });
    } else if (key === 'final-results') {
      dispatch({ type: 'GO_TO_FINAL_RESULTS' });
    }
  };

  const goPrev = () => {
    const prevIdx = currentIndex - 1;
    if (prevIdx >= 0) {
      navigateTo(SECTIONS[prevIdx].key);
    }
  };

  const goNext = () => {
    const nextIdx = currentIndex + 1;
    if (nextIdx < SECTIONS.length && isUnlocked(SECTIONS[nextIdx].key)) {
      navigateTo(SECTIONS[nextIdx].key);
    }
  };

  // Don't show grading as a screen - just show quiz tab with indicator
  const isGrading = state.screen === 'grading';

  return (
    <nav className="navbar">
      <button
        className="navbar__arrow"
        onClick={goPrev}
        disabled={currentIndex === 0}
        aria-label="Previous section"
      >
        &#8592;
      </button>

      <div className="navbar__sections">
        {SECTIONS.map((section, i) => {
          const unlocked = isUnlocked(section.key);
          const active = i === currentIndex;

          return (
            <button
              key={section.key}
              className={`navbar__section ${active ? 'navbar__section--active' : ''} ${
                !unlocked ? 'navbar__section--locked' : ''
              }`}
              onClick={() => navigateTo(section.key)}
              disabled={!unlocked}
            >
              <span className="navbar__dot">
                {!unlocked ? '🔒' : active ? '●' : '○'}
              </span>
              <span className="navbar__label">
                {section.label}
                {isGrading && section.key === 'quiz' && (
                  <span className="navbar__grading-badge">Grading...</span>
                )}
              </span>
            </button>
          );
        })}
      </div>

      <button
        className="navbar__arrow"
        onClick={goNext}
        disabled={
          currentIndex >= SECTIONS.length - 1 ||
          !isUnlocked(SECTIONS[currentIndex + 1]?.key)
        }
        aria-label="Next section"
      >
        &#8594;
      </button>
    </nav>
  );
}
