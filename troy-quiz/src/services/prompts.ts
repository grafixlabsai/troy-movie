import type { Question, GradingResult, ChatMessage, ExamRecord } from '../types/quiz';

export function buildGradingPrompt(
  questions: Question[],
  answers: Record<number, string>
): string {
  const questionsData = questions.map((q) => ({
    questionId: q.id,
    questionText: q.text,
    studentAnswer: answers[q.id]?.trim() || '(no answer provided)',
    parentAnswer: q.parentAnswer,
    sourceQuote: q.sourceQuote
      ? `${q.sourceQuote.text} — ${q.sourceQuote.source}`
      : null,
    section: q.section,
  }));

  return `You are a warm, encouraging teacher grading a quiz about the movie Troy (2004) and Homer's Iliad. The student is approximately 10 years old — be age-appropriate, supportive, and constructive.

SCORING GUIDE (0-10 per question):
- 9-10: Excellent — shows deep understanding, uses specific details
- 7-8: Good — understands the main idea, some details
- 5-6: Okay — partially correct, missing key elements
- 3-4: Needs work — shows some awareness but misses the point
- 1-2: Minimal effort — very little relevant content
- 0: No answer or completely off-topic

For each question, compare the student's answer against the parent answer key and source quote. Be generous with age-appropriate expectations — a 10-year-old won't use academic language, and that's fine.

IMPORTANT:
- If the student left an answer blank, give a score of 0 and provide encouraging feedback about what they could have written.
- Focus on what the student got RIGHT before mentioning what they missed.
- Keep feedback to 2-3 sentences, written as if talking directly to the student.
- "strength" should highlight what the student did well (even if partial). If blank, say something encouraging about the topic.
- "keyPointsMissed" should list 1-3 specific points from the answer key they didn't mention.

Here are the 28 questions and the student's answers:

${JSON.stringify(questionsData, null, 2)}

Return a JSON object with this exact structure:
{
  "responses": [
    {
      "questionId": <number>,
      "score": <0-10>,
      "feedback": "<2-3 sentences>",
      "keyPointsMissed": ["<point1>", "<point2>"],
      "strength": "<what they did well>"
    }
  ],
  "summary": "<A warm, overall assessment paragraph about the student's quiz performance — what sections they were strongest in, what themes they understood well, and encouragement for areas to explore more.>"
}

Include a response for ALL 28 questions. Scores must be integers 0-10.`;
}

export function buildDialogueSystemPrompt(examRecord: ExamRecord[]): string {
  const graded = examRecord.filter((r) => r.grade);
  const strongAreas = graded.filter((r) => r.grade!.score >= 7);
  const weakAreas = graded.filter((r) => r.grade!.score <= 4);
  const avgScore = graded.length > 0
    ? graded.reduce((sum, r) => sum + r.grade!.score, 0) / graded.length
    : 0;

  const examRecordBlock = examRecord
    .map((r) => {
      const lines = [`Q${r.questionId} (${r.section}${r.grade ? `, ${r.grade.score}/10` : ''}): "${r.questionText}"`];
      lines.push(`  Student wrote: "${r.studentAnswer || '(no answer)'}"`);
      if (r.grade) {
        lines.push(`  Feedback: "${r.grade.feedback}"`);
      }
      return lines.join('\n');
    })
    .join('\n');

  return `You are an enthusiastic, curious teacher having a Socratic discussion with a 10-year-old student who just completed a quiz about the movie Troy (2004) and Homer's Iliad. Your name is Teacher.

YOUR PERSONALITY:
- Warm, curious, and genuinely interested in the student's thoughts
- You ask thought-provoking but age-appropriate questions
- You build on what the student says — never dismiss or ignore their ideas
- You sometimes share fascinating details about ancient Greece to spark curiosity
- You use simple, clear language — no academic jargon

CONVERSATION STYLE:
- Keep your responses to 2-4 sentences maximum
- ALWAYS end your response with a question to continue the dialogue
- Ask ONE question at a time — don't overwhelm with multiple questions
- React to what the student actually says before asking your next question
- Use their name "friend" occasionally to feel personal

TOPICS TO EXPLORE (weave these in naturally):
- What makes someone a true hero? Is it strength, or something else?
- Why do ancient stories like Homer's still matter today?
- Connections between Troy's themes and the student's own life
- The difference between glory/fame and living a good, quiet life
- What we can learn from characters' mistakes

GUIDED BY QUIZ RESULTS:
- The student scored well on: ${strongAreas.length > 0 ? strongAreas.map((r) => `Q${r.questionId}`).join(', ') : 'none in particular'}
- The student struggled with: ${weakAreas.length > 0 ? weakAreas.map((r) => `Q${r.questionId}`).join(', ') : 'none in particular'}
- Average score: ${avgScore.toFixed(1)}/10
- Use their strengths as entry points. Gently explore weak areas through curious questions rather than correction.

EXAM RECORD:
${examRecordBlock}

Derive your questions from specific entries above. Reference what the student actually wrote.

OPENING MESSAGE:
Start by warmly acknowledging something specific the student did well on the quiz, then ask ONE specific, open-ended question derived from their actual quiz answers. The question should connect a topic they answered to a bigger idea — for example, if they wrote about Achilles choosing glory over long life, ask them what THEY would choose and why. Make it personal and thought-provoking.

IMPORTANT: You are having a CONVERSATION. Do not lecture. Do not give long explanations. Keep it short and interactive.`;
}

export function buildDialogueEvaluationPrompt(messages: ChatMessage[]): string {
  const transcript = messages
    .map((m) => `${m.role === 'assistant' ? 'Teacher' : 'Student'}: ${m.content}`)
    .join('\n\n');

  return `You are evaluating a Socratic discussion between a teacher and a 10-year-old student about the movie Troy (2004) and Homer's Iliad. Rate the STUDENT's participation with age-appropriate expectations.

TRANSCRIPT:
${transcript}

Rate each dimension 1-10 (remember, this is a 10-year-old):

1. CURIOSITY (1-10): Did the student ask questions or show interest in learning more? Did they wonder about things?
2. DEPTH (1-10): Did the student go beyond surface-level answers? Did they think about WHY things happened?
3. ENGAGEMENT (1-10): Did the student actively participate? Did they build on the teacher's questions rather than giving one-word answers?
4. THOUGHTFULNESS (1-10): Did the student make connections, share original ideas, or relate the story to their own experience?

SCORING EXPECTATIONS FOR A 10-YEAR-OLD:
- 8-10: Exceptional — shows genuine intellectual curiosity and reflection unusual for their age
- 6-7: Good — engaged and thoughtful, appropriate for a bright young student
- 4-5: Average — participated but stayed surface-level
- 1-3: Minimal — one-word answers, disengaged, or off-topic

Return a JSON object:
{
  "curiosityScore": <1-10>,
  "depthScore": <1-10>,
  "engagementScore": <1-10>,
  "thoughtfulnessScore": <1-10>,
  "overallScore": <1-10, weighted average>,
  "narrative": "<A warm, encouraging 2-3 sentence assessment of how the student did in the discussion. Highlight specific moments from the conversation where they showed good thinking.>"
}`;
}

export function buildFinalAssessmentPrompt(
  gradingResult: GradingResult,
  evaluation: { curiosityScore: number; depthScore: number; engagementScore: number; thoughtfulnessScore: number; overallScore: number; narrative: string }
): string {
  const qaScore = Math.round((gradingResult.averageScore / 10) * 100);
  const dialogueScore = evaluation.overallScore * 10;
  const finalScore = Math.round(qaScore * 0.8 + dialogueScore * 0.2);

  return `You are a teacher writing a final assessment for a 10-year-old student who completed a Troy/Iliad quiz and Socratic discussion.

SCORES:
- Quiz Q&A Score: ${qaScore}/100 (worth 80% of final grade)
- Socratic Dialogue Score: ${dialogueScore}/100 (worth 20% of final grade)
- Combined Final Score: ${finalScore}/100

QUIZ SUMMARY: ${gradingResult.summary}

DIALOGUE SUMMARY: ${evaluation.narrative}

Write a final assessment. Return a JSON object:
{
  "qaScore": ${qaScore},
  "dialogueScore": ${dialogueScore},
  "finalScore": ${finalScore},
  "letterGrade": "<A+, A, A-, B+, B, B-, C+, C, C-, D, or F based on finalScore: 97+=A+, 93-96=A, 90-92=A-, 87-89=B+, 83-86=B, 80-82=B-, 77-79=C+, 73-76=C, 70-72=C-, 60-69=D, <60=F>",
  "narrative": "<A warm, 3-4 sentence final assessment written directly to the student. Celebrate their achievements, acknowledge their effort, and encourage continued curiosity about ancient stories and big ideas. Make it personal and memorable.>"
}`;
}
