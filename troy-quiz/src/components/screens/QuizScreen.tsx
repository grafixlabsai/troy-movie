import { useState } from 'react';
import { useQuiz } from '../../store/quizStore';
import { questions, getSectionForQuestion, isFirstOfSection } from '../../data/quizData';
import { createSave, buildExamRecord } from '../../services/saves';
import PageTransition from '../ui/PageTransition';
import ProgressBar from '../quiz/ProgressBar';
import SectionBanner from '../quiz/SectionBanner';
import QuestionCard from '../quiz/QuestionCard';
import NavigationButtons from '../quiz/NavigationButtons';
import '../../styles/quiz.css';

export default function QuizScreen() {
  const { state, dispatch } = useQuiz();
  const [saving, setSaving] = useState(false);
  const question = questions[state.currentIndex];
  const section = question ? getSectionForQuestion(question.id) : undefined;
  const showBanner = isFirstOfSection(state.currentIndex);

  const handleSave = async () => {
    setSaving(true);
    try {
      const examRecord = buildExamRecord(
        questions,
        state.answers,
        state.gradingResult?.responses
      );
      await createSave(state, examRecord);
      dispatch({ type: 'GO_TO_LANDING' });
    } catch (err) {
      console.error('Failed to save:', err);
      setSaving(false);
    }
  };

  return (
    <div className="quiz">
      <ProgressBar />

      <PageTransition
        transitionKey={`q-${state.currentIndex}`}
        direction="horizontal"
      >
        <>
          {showBanner && section && <SectionBanner section={section} />}
          <QuestionCard question={question} />
        </>
      </PageTransition>

      <NavigationButtons />

      <button
        className="quiz__save-btn"
        onClick={handleSave}
        disabled={saving}
      >
        {saving ? 'Saving...' : 'Save & Continue Later'}
      </button>
    </div>
  );
}
