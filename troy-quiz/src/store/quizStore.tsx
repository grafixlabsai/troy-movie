import {
  createContext,
  useContext,
  useReducer,
  useEffect,
  type ReactNode,
  type Dispatch,
} from 'react';
import type { QuizState, QuizAction, SerializedQuizState } from '../types/quiz';
import { TOTAL_QUESTIONS } from '../data/quizData';

const STORAGE_KEY = 'troy-quiz-state';

const initialState: QuizState = {
  screen: 'landing',
  currentIndex: 0,
  answers: {},
  hintsRevealed: new Set(),
  gradingResult: null,
  gradingError: null,
  gradingInProgress: false,
  dialogueMessages: [],
  dialogueComplete: false,
  dialogueEvaluation: null,
  finalAssessment: null,
  aiError: null,
};

function quizReducer(state: QuizState, action: QuizAction): QuizState {
  switch (action.type) {
    case 'NEXT':
      if (state.currentIndex < TOTAL_QUESTIONS - 1) {
        return { ...state, currentIndex: state.currentIndex + 1 };
      }
      return state;

    case 'PREV':
      if (state.currentIndex > 0) {
        return { ...state, currentIndex: state.currentIndex - 1 };
      }
      return state;

    case 'SET_ANSWER':
      return {
        ...state,
        answers: { ...state.answers, [action.questionId]: action.answer },
      };

    case 'TOGGLE_HINT': {
      const next = new Set(state.hintsRevealed);
      if (next.has(action.questionId)) {
        next.delete(action.questionId);
      } else {
        next.add(action.questionId);
      }
      return { ...state, hintsRevealed: next };
    }

    case 'GO_TO_RESULTS':
      return { ...state, screen: 'results' };

    case 'GO_TO_QUIZ':
      return { ...state, screen: 'quiz', currentIndex: 0 };

    case 'RESTART':
      return { ...initialState, hintsRevealed: new Set(), screen: 'landing' };

    case 'HYDRATE':
      return {
        ...state,
        ...action.state,
        hintsRevealed: new Set(action.state.hintsRevealed ?? []),
        gradingInProgress: false,
        aiError: null,
      };

    case 'GO_TO_LANDING':
      return { ...state, screen: 'landing' };

    case 'START_GRADING':
      return {
        ...state,
        screen: 'grading',
        gradingResult: null,
        gradingError: null,
        gradingInProgress: true,
        dialogueMessages: [],
        dialogueComplete: false,
        dialogueEvaluation: null,
        finalAssessment: null,
        aiError: null,
      };

    case 'SET_GRADING_RESULT':
      return {
        ...state,
        gradingResult: action.result,
        gradingInProgress: false,
        gradingError: null,
      };

    case 'SET_GRADING_ERROR':
      return {
        ...state,
        gradingError: action.error,
        gradingInProgress: false,
      };

    case 'GO_TO_DIALOGUE':
      return { ...state, screen: 'dialogue' };

    case 'ADD_DIALOGUE_MESSAGE':
      return {
        ...state,
        dialogueMessages: [...state.dialogueMessages, action.message],
      };

    case 'UPDATE_LAST_ASSISTANT_MESSAGE': {
      const msgs = [...state.dialogueMessages];
      for (let i = msgs.length - 1; i >= 0; i--) {
        if (msgs[i].role === 'assistant') {
          msgs[i] = { ...msgs[i], content: action.content };
          break;
        }
      }
      return { ...state, dialogueMessages: msgs };
    }

    case 'COMPLETE_DIALOGUE':
      return { ...state, dialogueComplete: true };

    case 'SET_DIALOGUE_EVALUATION':
      return { ...state, dialogueEvaluation: action.evaluation };

    case 'SET_FINAL_ASSESSMENT':
      return { ...state, finalAssessment: action.assessment };

    case 'GO_TO_FINAL_RESULTS':
      return { ...state, screen: 'final-results' };

    case 'SET_AI_ERROR':
      return { ...state, aiError: action.error };

    case 'CLEAR_AI_ERROR':
      return { ...state, aiError: null };

    default:
      return state;
  }
}

export function serializeState(state: QuizState): SerializedQuizState {
  return {
    screen: state.screen,
    currentIndex: state.currentIndex,
    answers: state.answers,
    hintsRevealed: [...state.hintsRevealed],
    gradingResult: state.gradingResult,
    gradingError: state.gradingError,
    dialogueMessages: state.dialogueMessages,
    dialogueComplete: state.dialogueComplete,
    dialogueEvaluation: state.dialogueEvaluation,
    finalAssessment: state.finalAssessment,
  };
}

interface QuizContextValue {
  state: QuizState;
  dispatch: Dispatch<QuizAction>;
}

const QuizContext = createContext<QuizContextValue | null>(null);

function getInitialState(): QuizState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        screen: parsed.screen ?? 'landing',
        currentIndex: parsed.currentIndex ?? 0,
        answers: parsed.answers ?? {},
        hintsRevealed: new Set(parsed.hintsRevealed ?? []),
        gradingResult: parsed.gradingResult ?? null,
        gradingError: parsed.gradingError ?? null,
        gradingInProgress: false, // always false on rehydration
        dialogueMessages: parsed.dialogueMessages ?? [],
        dialogueComplete: parsed.dialogueComplete ?? false,
        dialogueEvaluation: parsed.dialogueEvaluation ?? null,
        finalAssessment: parsed.finalAssessment ?? null,
        aiError: null,
      };
    }
  } catch {
    // ignore corrupt data
  }
  return initialState;
}

export function QuizProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(quizReducer, undefined, getInitialState);

  // Persist to localStorage on state changes
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(serializeState(state)));
    } catch {
      // storage full or unavailable
    }
  }, [state]);

  return (
    <QuizContext.Provider value={{ state, dispatch }}>
      {children}
    </QuizContext.Provider>
  );
}

export function useQuiz() {
  const ctx = useContext(QuizContext);
  if (!ctx) throw new Error('useQuiz must be used within QuizProvider');
  return ctx;
}
