import { QuizProvider, useQuiz } from './store/quizStore';
import PageTransition from './components/ui/PageTransition';
import NavBar from './components/ui/NavBar';
import MediterraneanBackground from './components/background/MediterraneanBackground';
import LandingScreen from './components/screens/LandingScreen';
import QuizScreen from './components/screens/QuizScreen';
import GradingScreen from './components/screens/GradingScreen';
import DialogueScreen from './components/screens/DialogueScreen';
import FinalResultsScreen from './components/screens/FinalResultsScreen';
import './styles/global.css';
import './styles/animations.css';

function AppContent() {
  const { state } = useQuiz();
  const showNav = state.screen !== 'landing';

  return (
    <>
      <MediterraneanBackground />
      <div className="content-marble">
        {showNav && <NavBar />}
        {showNav && <div className="navbar-spacer" />}
        <PageTransition transitionKey={state.screen} direction="fade">
          {state.screen === 'landing' && <LandingScreen />}
          {state.screen === 'quiz' && <QuizScreen />}
          {state.screen === 'grading' && <GradingScreen />}
          {state.screen === 'dialogue' && <DialogueScreen />}
          {state.screen === 'final-results' && <FinalResultsScreen />}
        </PageTransition>
      </div>
    </>
  );
}

export default function App() {
  return (
    <QuizProvider>
      <AppContent />
    </QuizProvider>
  );
}
