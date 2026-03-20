import type {
  GradingResult,
  ChatMessage,
  DialogueEvaluation,
  FinalAssessment,
  ExamRecord,
} from '../types/quiz';
import { questions } from '../data/quizData';
import {
  buildGradingPrompt,
  buildDialogueSystemPrompt,
  buildDialogueEvaluationPrompt,
  buildFinalAssessmentPrompt,
} from './prompts';
// Note: 'questions' is still used by gradeQuiz

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY as string;
const MODEL = 'gemini-2.0-flash';
const BASE_URL = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}`;

interface GeminiRequest {
  contents: { role: string; parts: { text: string }[] }[];
  systemInstruction?: { parts: { text: string }[] };
  generationConfig?: Record<string, unknown>;
}

// Non-streaming request
async function generateContent(request: GeminiRequest): Promise<string> {
  const url = `${BASE_URL}:generateContent?key=${API_KEY}`;
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(request),
  });

  if (!res.ok) {
    const errorText = await res.text();
    throw new Error(`Gemini API error ${res.status}: ${errorText}`);
  }

  const data = await res.json();
  const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) throw new Error('No text in Gemini response');
  return text;
}

// Streaming request
function streamContent(
  request: GeminiRequest,
  onChunk: (accumulated: string) => void,
  onDone: (final: string) => void,
  onError: (error: Error) => void
): AbortController {
  const controller = new AbortController();
  const url = `${BASE_URL}:streamGenerateContent?alt=sse&key=${API_KEY}`;

  (async () => {
    try {
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(request),
        signal: controller.signal,
      });

      if (!res.ok) {
        const errorText = await res.text();
        throw new Error(`Gemini API error ${res.status}: ${errorText}`);
      }

      const reader = res.body?.getReader();
      if (!reader) throw new Error('No response body');

      const decoder = new TextDecoder();
      let accumulated = '';
      let buffer = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split('\n');
        buffer = lines.pop() || '';

        for (const line of lines) {
          if (line.startsWith('data: ')) {
            const jsonStr = line.slice(6).trim();
            if (!jsonStr || jsonStr === '[DONE]') continue;
            try {
              const parsed = JSON.parse(jsonStr);
              const chunk = parsed.candidates?.[0]?.content?.parts?.[0]?.text;
              if (chunk) {
                accumulated += chunk;
                onChunk(accumulated);
              }
            } catch {
              // skip malformed JSON chunks
            }
          }
        }
      }

      onDone(accumulated);
    } catch (err) {
      if ((err as Error).name !== 'AbortError') {
        onError(err as Error);
      }
    }
  })();

  return controller;
}

function extractJSON(text: string): string {
  // Try to extract JSON from markdown code blocks or raw text
  const codeBlockMatch = text.match(/```(?:json)?\s*([\s\S]*?)```/);
  if (codeBlockMatch) return codeBlockMatch[1].trim();
  // Try to find raw JSON object
  const jsonMatch = text.match(/\{[\s\S]*\}/);
  if (jsonMatch) return jsonMatch[0];
  return text;
}

export async function gradeQuiz(
  answers: Record<number, string>
): Promise<GradingResult> {
  const prompt = buildGradingPrompt(questions, answers);

  const request: GeminiRequest = {
    contents: [{ role: 'user', parts: [{ text: prompt }] }],
    generationConfig: {
      responseMimeType: 'application/json',
      temperature: 0.3,
    },
  };

  const text = await generateContent(request);
  const parsed = JSON.parse(extractJSON(text));

  // Compute average score
  const totalScore = parsed.responses.reduce(
    (sum: number, r: { score: number }) => sum + r.score,
    0
  );
  parsed.averageScore = totalScore / parsed.responses.length;

  return parsed as GradingResult;
}

export function startDialogueTurn(
  messages: ChatMessage[],
  examRecord: ExamRecord[],
  onChunk: (accumulated: string) => void,
  onDone: (final: string) => void,
  onError: (error: Error) => void
): AbortController {
  const systemPrompt = buildDialogueSystemPrompt(examRecord);

  const contents = messages.map((m) => ({
    role: m.role === 'assistant' ? 'model' : 'user',
    parts: [{ text: m.content }],
  }));

  // If no messages yet, build a context-rich starter prompt from the exam record
  if (contents.length === 0) {
    const graded = examRecord.filter((r) => r.grade);
    const sorted = [...graded].sort((a, b) => b.grade!.score - a.grade!.score);
    const best = sorted[0];
    const weakest = sorted[sorted.length - 1];
    const avgScore = graded.length > 0
      ? graded.reduce((sum, r) => sum + r.grade!.score, 0) / graded.length
      : 0;

    const lines = [
      `Hi! I just finished the Troy quiz. My overall average was ${avgScore.toFixed(1)}/10.`,
    ];
    if (best) {
      lines.push(`I think I did best on: "${best.questionText}" — I scored ${best.grade!.score}/10.`);
    }
    if (weakest && weakest.questionId !== best?.questionId) {
      lines.push(`I struggled with: "${weakest.questionText}" — I scored ${weakest.grade!.score}/10.`);
    }
    lines.push('Can you ask me a thought-provoking question about what I learned?');

    contents.push({
      role: 'user',
      parts: [{ text: lines.join(' ') }],
    });
  }

  const request: GeminiRequest = {
    contents,
    systemInstruction: { parts: [{ text: systemPrompt }] },
    generationConfig: {
      temperature: 0.7,
      maxOutputTokens: 300,
    },
  };

  return streamContent(request, onChunk, onDone, onError);
}

export async function evaluateDialogue(
  messages: ChatMessage[]
): Promise<DialogueEvaluation> {
  const prompt = buildDialogueEvaluationPrompt(messages);

  const request: GeminiRequest = {
    contents: [{ role: 'user', parts: [{ text: prompt }] }],
    generationConfig: {
      responseMimeType: 'application/json',
      temperature: 0.2,
    },
  };

  const text = await generateContent(request);
  return JSON.parse(extractJSON(text)) as DialogueEvaluation;
}

export async function generateFinalAssessment(
  gradingResult: GradingResult,
  evaluation: DialogueEvaluation
): Promise<FinalAssessment> {
  const prompt = buildFinalAssessmentPrompt(gradingResult, evaluation);

  const request: GeminiRequest = {
    contents: [{ role: 'user', parts: [{ text: prompt }] }],
    generationConfig: {
      responseMimeType: 'application/json',
      temperature: 0.3,
    },
  };

  const text = await generateContent(request);
  return JSON.parse(extractJSON(text)) as FinalAssessment;
}
