import type {
  ExamSaveFile,
  ExamRecord,
  SaveMeta,
  SerializedQuizState,
  QuizState,
} from '../types/quiz';
import type { Question } from '../types/quiz';
import { questions, TOTAL_QUESTIONS } from '../data/quizData';

export async function listSaves(): Promise<SaveMeta[]> {
  const res = await fetch('/api/saves');
  if (!res.ok) throw new Error('Failed to list saves');
  return res.json();
}

export async function loadSave(id: string): Promise<ExamSaveFile> {
  const res = await fetch(`/api/saves/${encodeURIComponent(id)}`);
  if (!res.ok) throw new Error('Failed to load save');
  return res.json();
}

export async function createSave(
  state: QuizState,
  examRecord: ExamRecord[]
): Promise<{ id: string; filename: string }> {
  const now = new Date();
  const id = now.toISOString().replace(/[:.]/g, '-').slice(0, 19);

  const answeredCount = Object.values(state.answers).filter(
    (a) => a.trim().length > 0
  ).length;

  const serialized = serializeState(state);

  const saveFile: ExamSaveFile = {
    meta: {
      id,
      savedAt: now.toISOString(),
      answeredCount,
      totalQuestions: TOTAL_QUESTIONS,
      screen: state.screen,
    },
    examRecord,
    state: serialized,
  };

  const res = await fetch('/api/saves', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(saveFile),
  });

  if (!res.ok) throw new Error('Failed to create save');
  return res.json();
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

export function buildExamRecord(
  allQuestions: Question[],
  answers: Record<number, string>,
  gradingResponses?: { questionId: number; score: number; feedback: string; keyPointsMissed: string[]; strength: string }[]
): ExamRecord[] {
  const gradeMap = new Map(
    (gradingResponses ?? []).map((r) => [r.questionId, r])
  );

  return allQuestions.map((q) => {
    const gr = gradeMap.get(q.id);
    const record: ExamRecord = {
      questionId: q.id,
      section: q.section,
      questionText: q.text,
      parentAnswer: q.parentAnswer,
      studentAnswer: answers[q.id]?.trim() || '',
    };
    if (q.hint) record.hint = q.hint;
    if (q.sourceQuote) record.sourceQuote = q.sourceQuote;
    if (gr) {
      record.grade = {
        score: gr.score,
        feedback: gr.feedback,
        keyPointsMissed: gr.keyPointsMissed,
        strength: gr.strength,
      };
    }
    return record;
  });
}

// Re-export questions for convenience
export { questions };
