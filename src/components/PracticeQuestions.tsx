import { useEffect, useState, type FormEvent } from 'react';
import type { Topic } from '../data/mathsData';
import type { QuestionAttempt } from '../utils/storage';
import { SectionCard } from './SectionCard';

interface PracticeQuestionsProps {
  unitTitle: string;
  topic: Topic;
  isCompleted: boolean;
  topicAttempts: Record<string, QuestionAttempt>;
  onSaveAttempt: (topicId: string, questionId: string, attempt: QuestionAttempt) => void;
  onMarkTopicComplete: (topicId: string) => void;
  onBackToLearn: () => void;
  onBackToPlan: () => void;
}

function normalizeAnswer(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(/²/g, '^2')
    .replace(/³/g, '^3')
    .replace(/−/g, '-')
    .replace(/\s+/g, '')
    .replace(/\*/g, '');
}

/**
 * Feature 3: Practice Questions.
 * Lets students answer one question at a time, checks normalized final answers,
 * shows the correct answer and explanation, computes a final score, and persists
 * progress in localStorage.
 */
export function PracticeQuestions({
  unitTitle,
  topic,
  isCompleted,
  topicAttempts,
  onSaveAttempt,
  onMarkTopicComplete,
  onBackToLearn,
  onBackToPlan,
}: PracticeQuestionsProps) {
  const [questionIndex, setQuestionIndex] = useState(0);
  const [answerInput, setAnswerInput] = useState('');
  const [emptyError, setEmptyError] = useState('');

  const questions = topic.practiceQuestions;
  const currentQuestion = questions[questionIndex] ?? questions[0];

  useEffect(() => {
    setQuestionIndex(0);
    setEmptyError('');
  }, [topic.id]);

  useEffect(() => {
    if (!currentQuestion) return;
    const savedAttempt = topicAttempts[currentQuestion.id];
    setAnswerInput(savedAttempt ? savedAttempt.submitted : '');
    setEmptyError('');
  }, [currentQuestion, topicAttempts]);

  if (!currentQuestion) {
    return (
      <div>
        <div className="eyebrow">Step 3 / 3 • Practice Questions</div>
        <h2>{topic.title}</h2>
        <SectionCard title="No Practice Questions">
          <p className="muted">No practice questions are available for this topic yet.</p>
          <div className="actions">
            <button type="button" className="btn secondary" onClick={onBackToPlan}>
              Back to Study Plan
            </button>
          </div>
        </SectionCard>
      </div>
    );
  }

  const currentResult = topicAttempts[currentQuestion.id];
  const answeredCount = questions.filter((q) => Boolean(topicAttempts[q.id])).length;
  const score = questions.filter((q) => topicAttempts[q.id]?.isCorrect).length;
  const allAnswered = answeredCount === questions.length;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = answerInput.trim();
    if (!trimmed) {
      setEmptyError('Please enter an answer before submitting.');
      return;
    }

    const normalized = normalizeAnswer(trimmed);
    const isCorrect = currentQuestion.acceptedAnswers
      .map(normalizeAnswer)
      .includes(normalized);

    setEmptyError('');
    onSaveAttempt(topic.id, currentQuestion.id, {
      submitted: trimmed,
      isCorrect,
    });
  }

  return (
    <div>
      <div className="eyebrow">
        Step 3 / 3 • Practice Questions • {unitTitle}
      </div>
      <h2>Practise: {topic.title}</h2>
      <p className="muted">
        Solve one question at a time on paper first, enter your final answer below, and check the explanation.
      </p>

      <div className="stat-grid">
        <div className="stat">
          <span className="tiny">QUESTION</span>
          <strong>
            {questionIndex + 1} / {questions.length}
          </strong>
          <span className="tiny">
            {answeredCount} of {questions.length} answered
          </span>
        </div>
        <div className="stat">
          <span className="tiny">PRACTICE SCORE</span>
          <strong>
            Score: {score} / {questions.length}
          </strong>
          <span className="tiny">Saved in browser localStorage</span>
        </div>
      </div>

      <SectionCard
        pill={`Practice Question ${questionIndex + 1} of ${questions.length}`}
        title={currentQuestion.prompt}
      >
        <form onSubmit={handleSubmit}>
          <div className="field">
            <label htmlFor="practice-answer">Your final answer</label>
            <input
              id="practice-answer"
              type="text"
              value={answerInput}
              onChange={(event) => {
                setAnswerInput(event.target.value);
                if (emptyError) setEmptyError('');
              }}
              placeholder={currentQuestion.placeholder}
            />
          </div>

          <p className="format-hint">
            <strong>Accepted format:</strong> Enter only your final simplified answer (for powers use{' '}
            <code>^</code>, e.g. <code>3x^2 + 4x - 5</code>, or a plain integer like <code>18</code> or{' '}
            <code>-3</code>; spaces are ignored). Step-by-step working is not graded automatically.
          </p>

          {emptyError && (
            <p className="validation-msg" role="alert">
              {emptyError}
            </p>
          )}

          <div className="actions">
            <button type="submit" className="btn">
              Submit Answer
            </button>
            <button
              type="button"
              className="btn secondary"
              onClick={() => setQuestionIndex((prev) => prev - 1)}
              disabled={questionIndex === 0}
            >
              ← Previous Question
            </button>
            <button
              type="button"
              className="btn secondary"
              onClick={() => setQuestionIndex((prev) => prev + 1)}
              disabled={questionIndex === questions.length - 1}
            >
              Next Question →
            </button>
          </div>
        </form>

        {currentResult && (
          <div
            className={
              currentResult.isCorrect ? 'feedback correct' : 'feedback incorrect'
            }
            aria-live="polite"
          >
            <strong>
              {currentResult.isCorrect ? 'Correct!' : 'Incorrect.'}
            </strong>
            <p>
              <strong>Correct Answer:</strong>{' '}
              <code>{currentQuestion.correctAnswerDisplay}</code>
            </p>
            <p>
              <strong>Explanation:</strong> {currentQuestion.explanation}
            </p>
          </div>
        )}

        {allAnswered && (
          <div className="final-score-box" aria-live="polite">
            <span className="pill">Topic Practice Complete</span>
            <p className="final-score-text">
              <strong>
                Final Score: {score} / {questions.length}
              </strong>{' '}
              ({Math.round((score / questions.length) * 100)}%)
            </p>
            <p className="tiny">
              Your answers and score are saved in this browser. You can review questions or mark this topic completed below.
            </p>
          </div>
        )}

        <div className="rule" />

        <div className="actions">
          <button
            type="button"
            className="btn success"
            onClick={() => {
              onMarkTopicComplete(topic.id);
              onBackToPlan();
            }}
          >
            {isCompleted ? 'Completed ✓ (Back to Study Plan)' : 'Mark Topic Completed'}
          </button>
          <button type="button" className="btn secondary" onClick={onBackToLearn}>
            Back to Topic Learning
          </button>
          <button type="button" className="btn secondary" onClick={onBackToPlan}>
            Back to Study Plan
          </button>
        </div>
      </SectionCard>
    </div>
  );
}
