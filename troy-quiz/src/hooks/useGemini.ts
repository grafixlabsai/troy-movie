import { useCallback, useRef, useMemo } from 'react';
import { useQuiz } from '../store/quizStore';
import {
  gradeQuiz,
  startDialogueTurn,
  evaluateDialogue,
  generateFinalAssessment,
} from '../services/gemini';
import { buildExamRecord } from '../services/saves';
import { questions } from '../data/quizData';
import type { ChatMessage } from '../types/quiz';

export function useGemini() {
  const { state, dispatch } = useQuiz();
  const abortRef = useRef<AbortController | null>(null);

  const startGrading = useCallback(async () => {
    try {
      const result = await gradeQuiz(state.answers);
      dispatch({ type: 'SET_GRADING_RESULT', result });
    } catch (err) {
      dispatch({
        type: 'SET_GRADING_ERROR',
        error: (err as Error).message || 'Failed to grade quiz',
      });
    }
  }, [state.answers, dispatch]);

  const examRecord = useMemo(
    () => buildExamRecord(questions, state.answers, state.gradingResult?.responses),
    [state.answers, state.gradingResult]
  );

  const initiateDialogue = useCallback(() => {
    if (!state.gradingResult) return;

    abortRef.current?.abort();

    abortRef.current = startDialogueTurn(
      [],
      examRecord,
      (accumulated) => {
        dispatch({ type: 'UPDATE_LAST_ASSISTANT_MESSAGE', content: accumulated });
      },
      () => {
        // streaming done - nothing extra needed
      },
      (error) => {
        dispatch({ type: 'SET_AI_ERROR', error: error.message });
      }
    );
  }, [state.gradingResult, examRecord, dispatch]);

  const sendMessage = useCallback(
    (text: string) => {
      if (!state.gradingResult) return;

      // Add user message
      const userMessage: ChatMessage = {
        id: `user-${Date.now()}`,
        role: 'user',
        content: text,
        timestamp: Date.now(),
      };
      dispatch({ type: 'ADD_DIALOGUE_MESSAGE', message: userMessage });

      // Add placeholder assistant message
      const assistantMessage: ChatMessage = {
        id: `assistant-${Date.now() + 1}`,
        role: 'assistant',
        content: '',
        timestamp: Date.now() + 1,
      };
      dispatch({ type: 'ADD_DIALOGUE_MESSAGE', message: assistantMessage });

      abortRef.current?.abort();

      // Build conversation history including the new user message
      const allMessages = [...state.dialogueMessages, userMessage];

      abortRef.current = startDialogueTurn(
        allMessages,
        examRecord,
        (accumulated) => {
          dispatch({ type: 'UPDATE_LAST_ASSISTANT_MESSAGE', content: accumulated });
        },
        () => {
          // streaming done
        },
        (error) => {
          dispatch({ type: 'SET_AI_ERROR', error: error.message });
        }
      );
    },
    [state.gradingResult, state.dialogueMessages, examRecord, dispatch]
  );

  const endDialogue = useCallback(async () => {
    if (abortRef.current) {
      abortRef.current.abort();
    }

    dispatch({ type: 'COMPLETE_DIALOGUE' });

    try {
      const evaluation = await evaluateDialogue(state.dialogueMessages);
      dispatch({ type: 'SET_DIALOGUE_EVALUATION', evaluation });

      if (state.gradingResult) {
        const assessment = await generateFinalAssessment(
          state.gradingResult,
          evaluation
        );
        dispatch({ type: 'SET_FINAL_ASSESSMENT', assessment });
        dispatch({ type: 'GO_TO_FINAL_RESULTS' });
      }
    } catch (err) {
      dispatch({
        type: 'SET_AI_ERROR',
        error: (err as Error).message || 'Failed to evaluate dialogue',
      });
    }
  }, [state.dialogueMessages, state.gradingResult, dispatch]);

  const cleanup = useCallback(() => {
    if (abortRef.current) {
      abortRef.current.abort();
    }
  }, []);

  return {
    startGrading,
    initiateDialogue,
    sendMessage,
    endDialogue,
    cleanup,
  };
}
