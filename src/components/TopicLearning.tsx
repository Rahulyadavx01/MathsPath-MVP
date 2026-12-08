import type { Topic } from '../data/mathsData';
import { SectionCard } from './SectionCard';

interface TopicLearningProps {
  unitTitle: string;
  topic: Topic;
  topicIndex: number;
  totalTopics: number;
  isCompleted: boolean;
  onPreviousTopic: () => void;
  onNextTopic: () => void;
  onBackToPlan: () => void;
  onGoToPractice: () => void;
}

/**
 * Feature 2: Topic Learning.
 * Displays the topic explanation, key formulas, and step-by-step solved numerical example.
 */
export function TopicLearning({
  unitTitle,
  topic,
  topicIndex,
  totalTopics,
  isCompleted,
  onPreviousTopic,
  onNextTopic,
  onBackToPlan,
  onGoToPractice,
}: TopicLearningProps) {
  const hasPrevious = topicIndex > 0;
  const hasNext = topicIndex < totalTopics - 1;

  return (
    <div>
      <div className="eyebrow">
        Step 2 / 3 • Topic Learning • {unitTitle} ({topicIndex + 1} of {totalTopics})
      </div>
      <h2>{topic.title}</h2>
      <p className="muted">
        Read the concept explanation and formulas first, then follow the worked example step by step.
        {isCompleted ? ' (Marked completed)' : ''}
      </p>

      <SectionCard pill="Concept Explanation" title="Understand the Idea">
        <p className="body-text">{topic.explanation}</p>
        <div className="tip-box">
          <strong>Hindi + English Tip:</strong> {topic.hindiFriendlyNote}
        </div>
      </SectionCard>

      <SectionCard pill="Important Formulas" title="Key Formulas to Remember">
        <div className="formula-list">
          {topic.formulas.map((formula, index) => (
            <div key={index} className="formula">
              {formula}
            </div>
          ))}
        </div>
      </SectionCard>

      <SectionCard pill="Worked Example • Step by Step" title="Solved Numerical Example">
        <div className="formula">{topic.example.question}</div>

        <div className="topic-list">
          {topic.example.steps.map((step, index) => (
            <div key={index} className="task">
              <span className="num">{index + 1}</span>
              <div className="task-info">
                <strong>{step.title}</strong>
                <div className="tiny">{step.detail}</div>
              </div>
              <span className="pill">Step {index + 1}</span>
            </div>
          ))}
        </div>

        <div className="formula final-answer">
          Final Answer: {topic.example.finalAnswer}
        </div>

        <div className="actions">
          <button type="button" className="btn" onClick={onGoToPractice}>
            Go to Practice →
          </button>
          <button
            type="button"
            className="btn secondary"
            onClick={onPreviousTopic}
            disabled={!hasPrevious}
          >
            ← Previous Topic
          </button>
          <button
            type="button"
            className="btn secondary"
            onClick={onNextTopic}
            disabled={!hasNext}
          >
            Next Topic →
          </button>
          <button type="button" className="btn secondary" onClick={onBackToPlan}>
            Back to Study Plan
          </button>
        </div>
      </SectionCard>
    </div>
  );
}
