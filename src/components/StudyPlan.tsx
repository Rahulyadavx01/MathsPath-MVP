import type { Unit } from '../data/mathsData';
import type { QuestionAttempt } from '../utils/storage';
import { SectionCard } from './SectionCard';

interface StudyPlanProps {
  units: Unit[];
  selectedUnit: Unit;
  completedTopicIds: string[];
  practiceAttempts: Record<string, Record<string, QuestionAttempt>>;
  onSelectUnit: (unitId: string) => void;
  onToggleTopicComplete: (topicId: string) => void;
  onStudyTopic: (topicId: string) => void;
}

/**
 * Feature 1: Study Plan.
 * Lets students pick a Mathematics-I unit, follow topics in recommended order,
 * and track topic completion (saved in localStorage).
 */
export function StudyPlan({
  units,
  selectedUnit,
  completedTopicIds,
  practiceAttempts,
  onSelectUnit,
  onToggleTopicComplete,
  onStudyTopic,
}: StudyPlanProps) {
  const orderedTopics = [...selectedUnit.topics].sort((a, b) => a.order - b.order);
  const completedCount = orderedTopics.filter((topic) =>
    completedTopicIds.includes(topic.id)
  ).length;
  const totalCount = orderedTopics.length;
  const progressPercent =
    totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  return (
    <div>
      <div className="eyebrow">Step 1 / 3 • Study Plan</div>
      <h2>Your Mathematics-I Study Plan</h2>
      <p className="muted">
        Select a unit, study topics in recommended order, and mark each topic completed.
      </p>

      <div className="stat-grid">
        <div className="stat">
          <span className="tiny">SUBJECT</span>
          <strong>Engineering Mathematics-I</strong>
          <span className="tiny">{selectedUnit.title}</span>
        </div>
        <div className="stat">
          <span className="tiny">TOPICS COMPLETED</span>
          <strong>
            {completedCount} / {totalCount}
          </strong>
          <span className="tiny">{progressPercent}% complete in this unit</span>
        </div>
      </div>

      <SectionCard pill="Unit Selector" title="Choose a Mathematics-I Unit">
        <div className="field">
          <label htmlFor="unit-select">Engineering Mathematics-I Unit</label>
          <select
            id="unit-select"
            value={selectedUnit.id}
            onChange={(event) => onSelectUnit(event.target.value)}
          >
            {units.map((unit) => (
              <option key={unit.id} value={unit.id}>
                {unit.title}
              </option>
            ))}
          </select>
        </div>
        <p className="tiny">
          {selectedUnit.subtitle} • Sample syllabus data until verified against your university syllabus.
        </p>
      </SectionCard>

      <SectionCard pill="Recommended Order" title="Topics to Study">
        <div className="progress-row">
          <span>
            {completedCount} of {totalCount} topics completed
          </span>
          <span>{progressPercent}%</span>
        </div>
        <div className="progress-track" aria-hidden="true">
          <div
            className="progress-fill"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        <div className="rule" />

        <div className="topic-list">
          {orderedTopics.map((topic) => {
            const isDone = completedTopicIds.includes(topic.id);
            const topicMap = practiceAttempts[topic.id] ?? {};
            const attemptedCount = topic.practiceQuestions.filter((q) =>
              Boolean(topicMap[q.id])
            ).length;
            const correctCount = topic.practiceQuestions.filter(
              (q) => topicMap[q.id]?.isCorrect
            ).length;
            return (
              <div key={topic.id} className={isDone ? 'task done' : 'task'}>
                <label className="task-check">
                  <input
                    type="checkbox"
                    checked={isDone}
                    onChange={() => onToggleTopicComplete(topic.id)}
                    aria-label={`Mark ${topic.title} as completed`}
                  />
                  <span className="num">{topic.order}</span>
                </label>

                <div className="task-info">
                  <strong>{topic.title}</strong>
                  <div className="tiny">
                    {isDone ? 'Completed' : 'Not completed yet'} •{' '}
                    {topic.practiceQuestions.length} practice questions
                    {attemptedCount > 0 &&
                      ` • Saved score: ${correctCount} / ${topic.practiceQuestions.length}`}
                  </div>
                </div>

                <button
                  type="button"
                  className="btn secondary"
                  onClick={() => onStudyTopic(topic.id)}
                >
                  Study Topic →
                </button>
              </div>
            );
          })}
        </div>
      </SectionCard>
    </div>
  );
}
