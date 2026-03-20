export interface SourceQuote {
  text: string;
  source: string; // e.g. "Homer, Iliad, Book 1"
}

export interface Question {
  id: number;
  section: Section;
  text: string;
  hint?: string;
  parentAnswer: string;
  sourceQuote?: SourceQuote;
}

export type Section =
  | 'story'
  | 'literary'
  | 'homeric'
  | 'aristotelian'
  | 'bonus';

export interface SectionMeta {
  key: Section;
  title: string;
  subtitle: string;
  range: [number, number]; // inclusive start/end question ids
}

// AI Grading types
export interface TeacherResponse {
  questionId: number;
  score: number;            // 0-10
  feedback: string;         // 2-3 sentence teacher feedback
  keyPointsMissed: string[];
  strength: string;
}

export interface GradingResult {
  responses: TeacherResponse[];
  summary: string;          // Overall Q&A assessment paragraph
  averageScore: number;     // Computed from responses
}

export interface ChatMessage {
  id: string;
  role: 'assistant' | 'user';
  content: string;
  timestamp: number;
}

export interface DialogueEvaluation {
  curiosityScore: number;      // 1-10
  depthScore: number;          // 1-10
  engagementScore: number;     // 1-10
  thoughtfulnessScore: number; // 1-10
  overallScore: number;        // 1-10 weighted
  narrative: string;
}

export interface FinalAssessment {
  qaScore: number;        // 0-100, weighted 80%
  dialogueScore: number;  // 0-100, weighted 20%
  finalScore: number;     // 0-100 combined
  letterGrade: string;
  narrative: string;
}

export interface QuizState {
  screen: 'landing' | 'quiz' | 'results' | 'grading' | 'dialogue' | 'final-results';
  currentIndex: number;
  answers: Record<number, string>;
  hintsRevealed: Set<number>;
  gradingResult: GradingResult | null;
  gradingError: string | null;
  gradingInProgress: boolean;
  dialogueMessages: ChatMessage[];
  dialogueComplete: boolean;
  dialogueEvaluation: DialogueEvaluation | null;
  finalAssessment: FinalAssessment | null;
  aiError: string | null;
}

// --- Save / persistence types ---

export interface ExamRecord {
  questionId: number;
  section: string;
  questionText: string;
  hint?: string;
  parentAnswer: string;
  sourceQuote?: { text: string; source: string };
  studentAnswer: string;
  grade?: {
    score: number;
    feedback: string;
    keyPointsMissed: string[];
    strength: string;
  };
}

export interface SaveMeta {
  id: string;                    // e.g. "2026-03-01T20-39-03"
  savedAt: string;               // ISO timestamp
  answeredCount: number;
  totalQuestions: number;
  screen: string;
}

export interface SerializedQuizState {
  screen: QuizState['screen'];
  currentIndex: number;
  answers: Record<number, string>;
  hintsRevealed: number[];
  gradingResult: GradingResult | null;
  gradingError: string | null;
  dialogueMessages: ChatMessage[];
  dialogueComplete: boolean;
  dialogueEvaluation: DialogueEvaluation | null;
  finalAssessment: FinalAssessment | null;
}

export interface ExamSaveFile {
  meta: SaveMeta;
  examRecord: ExamRecord[];
  state: SerializedQuizState;
}

export type QuizAction =
  | { type: 'NEXT' }
  | { type: 'PREV' }
  | { type: 'SET_ANSWER'; questionId: number; answer: string }
  | { type: 'TOGGLE_HINT'; questionId: number }
  | { type: 'GO_TO_RESULTS' }
  | { type: 'GO_TO_QUIZ' }
  | { type: 'RESTART' }
  | { type: 'HYDRATE'; state: Partial<QuizState> | SerializedQuizState }
  | { type: 'START_GRADING' }
  | { type: 'SET_GRADING_RESULT'; result: GradingResult }
  | { type: 'SET_GRADING_ERROR'; error: string }
  | { type: 'GO_TO_DIALOGUE' }
  | { type: 'ADD_DIALOGUE_MESSAGE'; message: ChatMessage }
  | { type: 'UPDATE_LAST_ASSISTANT_MESSAGE'; content: string }
  | { type: 'COMPLETE_DIALOGUE' }
  | { type: 'SET_DIALOGUE_EVALUATION'; evaluation: DialogueEvaluation }
  | { type: 'SET_FINAL_ASSESSMENT'; assessment: FinalAssessment }
  | { type: 'GO_TO_FINAL_RESULTS' }
  | { type: 'SET_AI_ERROR'; error: string }
  | { type: 'CLEAR_AI_ERROR' }
  | { type: 'GO_TO_LANDING' };
