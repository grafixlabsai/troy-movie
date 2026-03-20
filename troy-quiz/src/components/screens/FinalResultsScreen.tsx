import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useQuiz } from '../../store/quizStore';
import { questions } from '../../data/quizData';
import ScoreRing from '../ui/ScoreRing';
import '../../styles/final-results.css';

function getScoreBadgeClass(score: number): string {
  if (score >= 7) return 'final-results__score-badge--high';
  if (score >= 5) return 'final-results__score-badge--mid';
  return 'final-results__score-badge--low';
}

type Tab = 'overview' | 'review' | 'discussion';

const fadeIn = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.35 } },
  exit: { opacity: 0, y: -8, transition: { duration: 0.2 } },
};

export default function FinalResultsScreen() {
  const { state, dispatch } = useQuiz();
  const { gradingResult, dialogueEvaluation, finalAssessment } = state;
  const [activeTab, setActiveTab] = useState<Tab>('overview');

  if (!finalAssessment || !gradingResult) {
    return (
      <div className="final-results" style={{ textAlign: 'center', paddingTop: '20vh' }}>
        <p>Loading results...</p>
      </div>
    );
  }

  const tabs: { key: Tab; label: string }[] = [
    { key: 'overview', label: 'Overview' },
    { key: 'review', label: 'Question Review' },
    ...(dialogueEvaluation
      ? [{ key: 'discussion' as Tab, label: 'Discussion' }]
      : []),
  ];

  return (
    <div className="final-results">
      {/* Hero — always visible */}
      <motion.div
        className="final-results__hero"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        <ScoreRing score={finalAssessment.finalScore} />
        <h1 className="final-results__grade">{finalAssessment.letterGrade}</h1>
        <p className="final-results__grade-label">Final Grade</p>
      </motion.div>

      {/* Score Breakdown */}
      <motion.div
        className="final-results__breakdown"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <div className="final-results__score-card">
          <div className="final-results__score-card-value">
            {finalAssessment.qaScore}
          </div>
          <div className="final-results__score-card-label">Quiz Q&A</div>
          <div className="final-results__score-card-weight">80% weight</div>
        </div>
        <div className="final-results__score-card">
          <div className="final-results__score-card-value">
            {finalAssessment.dialogueScore}
          </div>
          <div className="final-results__score-card-label">Discussion</div>
          <div className="final-results__score-card-weight">20% weight</div>
        </div>
      </motion.div>

      {/* Tab Navigation */}
      <div className="final-results__tabs">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            className={`final-results__tab ${
              activeTab === tab.key ? 'final-results__tab--active' : ''
            }`}
            onClick={() => setActiveTab(tab.key)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <AnimatePresence mode="wait">
        {activeTab === 'overview' && (
          <motion.div key="overview" {...fadeIn}>
            <div className="final-results__section">
              <h2 className="final-results__section-title">
                Teacher's Assessment
              </h2>
              <div className="final-results__narrative">
                {finalAssessment.narrative}
              </div>
            </div>

            <div className="final-results__section">
              <h2 className="final-results__section-title">Summary</h2>
              <div className="final-results__narrative">
                {gradingResult.summary}
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === 'review' && (
          <motion.div key="review" {...fadeIn}>
            <div className="final-results__section">
              <h2 className="final-results__section-title">
                Question-by-Question Review
              </h2>

              {questions.map((q) => {
                const response = gradingResult.responses.find(
                  (r) => r.questionId === q.id
                );
                const answer = state.answers[q.id];

                return (
                  <div key={q.id} className="final-results__question">
                    <div className="final-results__question-header">
                      <span className="final-results__question-num">
                        Q{q.id}
                      </span>
                      {response && (
                        <span
                          className={`final-results__score-badge ${getScoreBadgeClass(response.score)}`}
                        >
                          {response.score}/10
                        </span>
                      )}
                    </div>

                    <p className="final-results__question-text">{q.text}</p>

                    <p className="final-results__answer-label">Your Answer</p>
                    <p
                      className={`final-results__answer-text ${
                        !answer?.trim()
                          ? 'final-results__answer-text--empty'
                          : ''
                      }`}
                    >
                      {answer?.trim() || 'No answer provided'}
                    </p>

                    {response && (
                      <>
                        <p className="final-results__feedback">
                          {response.feedback}
                        </p>

                        {response.strength && (
                          <p className="final-results__strength">
                            &#9733; {response.strength}
                          </p>
                        )}

                        {response.keyPointsMissed.length > 0 && (
                          <div className="final-results__missed">
                            <span>Key points to explore:</span>
                            <ul className="final-results__missed-list">
                              {response.keyPointsMissed.map((point, i) => (
                                <li key={i}>{point}</li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </>
                    )}
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}

        {activeTab === 'discussion' && dialogueEvaluation && (
          <motion.div key="discussion" {...fadeIn}>
            <div className="final-results__section">
              <h2 className="final-results__section-title">
                Socratic Discussion Assessment
              </h2>

              <div className="final-results__narrative">
                {dialogueEvaluation.narrative}
              </div>

              <div className="final-results__dimensions">
                <div className="final-results__dimension">
                  <span className="final-results__dimension-label">
                    Curiosity
                  </span>
                  <span className="final-results__dimension-score">
                    {dialogueEvaluation.curiosityScore}/10
                  </span>
                </div>
                <div className="final-results__dimension">
                  <span className="final-results__dimension-label">Depth</span>
                  <span className="final-results__dimension-score">
                    {dialogueEvaluation.depthScore}/10
                  </span>
                </div>
                <div className="final-results__dimension">
                  <span className="final-results__dimension-label">
                    Engagement
                  </span>
                  <span className="final-results__dimension-score">
                    {dialogueEvaluation.engagementScore}/10
                  </span>
                </div>
                <div className="final-results__dimension">
                  <span className="final-results__dimension-label">
                    Thoughtfulness
                  </span>
                  <span className="final-results__dimension-score">
                    {dialogueEvaluation.thoughtfulnessScore}/10
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Actions */}
      <div className="final-results__actions">
        <button
          className="final-results__btn final-results__btn--primary"
          onClick={() => dispatch({ type: 'RESTART' })}
        >
          Start Over
        </button>
        <button
          className="final-results__btn final-results__btn--secondary"
          onClick={() => window.print()}
        >
          Print Results
        </button>
      </div>
    </div>
  );
}
