import { useQuiz } from '../../store/quizStore';
import { TOTAL_QUESTIONS } from '../../data/quizData';

export default function NavigationButtons() {
  const { state, dispatch } = useQuiz();
  const isFirst = state.currentIndex === 0;
  const isLast = state.currentIndex === TOTAL_QUESTIONS - 1;

  return (
    <div className="navigation">
      <button
        className="navigation__btn navigation__btn--prev"
        onClick={() => dispatch({ type: 'PREV' })}
        disabled={isFirst}
      >
        &#8592; Back
      </button>

      {isLast ? (
        <button
          className="navigation__btn navigation__btn--submit"
          onClick={() => dispatch({ type: 'START_GRADING' })}
        >
          Finish Quest &#10003;
        </button>
      ) : (
        <button
          className="navigation__btn navigation__btn--next"
          onClick={() => dispatch({ type: 'NEXT' })}
        >
          Next &#8594;
        </button>
      )}
    </div>
  );
}
