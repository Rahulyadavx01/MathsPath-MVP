import { useEffect, useState } from 'react';
import { PracticeQuestions } from './components/PracticeQuestions';
import { StudyPlan } from './components/StudyPlan';
import { TopicLearning } from './components/TopicLearning';
import { SAMPLE_UNITS } from './data/mathsData';
import {
  loadSavedState,
  saveState,
  type QuestionAttempt,
} from './utils/storage';

type ActiveView = 'plan' | 'learn' | 'practice';

const STEPS: { id: ActiveView; number: number; label: string }[] = [
  { id: 'plan', number: 1, label: 'Study Plan' },
  { id: 'learn', number: 2, label: 'Topic Learning' },
  { id: 'practice', number: 3, label: 'Practice Questions' },
];

export default function App() {
  const defaultUnit = SAMPLE_UNITS[0];
  const [initialSaved] = useState(() => loadSavedState(defaultUnit.id));

  const [activeView, setActiveView] = useState<ActiveView>('plan');
  const [selectedUnitId, setSelectedUnitId] = useState<string>(() => {
    const exists = SAMPLE_UNITS.some((u) => u.id === initialSaved.selectedUnitId);
    return exists ? initialSaved.selectedUnitId : defaultUnit.id;
  });
  const [completedTopicIds, setCompletedTopicIds] = useState<string[]>(
    initialSaved.completedTopicIds
  );
  const [practiceAttempts, setPracticeAttempts] = useState<
    Record<string, Record<string, QuestionAttempt>>
  >(initialSaved.practiceAttempts);

  const selectedUnit =
    SAMPLE_UNITS.find((unit) => unit.id === selectedUnitId) ?? defaultUnit;
  const orderedTopics = [...selectedUnit.topics].sort((a, b) => a.order - b.order);

  const [selectedTopicId, setSelectedTopicId] = useState<string>(
    () => orderedTopics[0]?.id ?? ''
  );

  const activeTopicIndex = Math.max(
    0,
    orderedTopics.findIndex((topic) => topic.id === selectedTopicId)
  );
  const activeTopic = orderedTopics[activeTopicIndex] ?? orderedTopics[0];

  useEffect(() => {
    saveState({ selectedUnitId, completedTopicIds, practiceAttempts });
  }, [selectedUnitId, completedTopicIds, practiceAttempts]);

  function handleSelectUnit(unitId: string) {
    const nextUnit = SAMPLE_UNITS.find((unit) => unit.id === unitId) ?? defaultUnit;
    const nextOrdered = [...nextUnit.topics].sort((a, b) => a.order - b.order);
    setSelectedUnitId(nextUnit.id);
    setSelectedTopicId(nextOrdered[0]?.id ?? '');
  }

  function handleToggleTopicComplete(topicId: string) {
    setCompletedTopicIds((prev) =>
      prev.includes(topicId)
        ? prev.filter((id) => id !== topicId)
        : [...prev, topicId]
    );
  }

  function handleMarkTopicComplete(topicId: string) {
    setCompletedTopicIds((prev) =>
      prev.includes(topicId) ? prev : [...prev, topicId]
    );
  }

  function handleSaveAttempt(
    topicId: string,
    questionId: string,
    attempt: QuestionAttempt
  ) {
    setPracticeAttempts((prev) => ({
      ...prev,
      [topicId]: {
        ...(prev[topicId] ?? {}),
        [questionId]: attempt,
      },
    }));
  }

  function handleStudyTopic(topicId: string) {
    setSelectedTopicId(topicId);
    setActiveView('learn');
  }

  return (
    <div className="shell">
      <header className="top">
        <div className="brand">
          MATHSPATH
          <small>ENGINEERING MATHEMATICS-I • STUDY ASSISTANT</small>
        </div>
        <div className="student">
          <strong>Rahul Singh</strong>
          <span>Roll No. 2602003</span>
        </div>
      </header>

      <div className="layout">
        <aside className="rail" aria-label="Study steps">
          <h3>Student Flow</h3>
          <nav className="steps">
            {STEPS.map((step) => (
              <button
                key={step.id}
                type="button"
                className={activeView === step.id ? 'step active' : 'step'}
                onClick={() => setActiveView(step.id)}
              >
                <span className="step-num">{step.number}</span>
                <span>{step.label}</span>
              </button>
            ))}
          </nav>
          <div className="rule" />
          <p className="tiny">
            Structured Engineering Mathematics-I MVP (Plan → Learn → Practice).
          </p>
        </aside>

        <main className="content">
          {activeView === 'plan' && (
            <StudyPlan
              units={SAMPLE_UNITS}
              selectedUnit={selectedUnit}
              completedTopicIds={completedTopicIds}
              practiceAttempts={practiceAttempts}
              onSelectUnit={handleSelectUnit}
              onToggleTopicComplete={handleToggleTopicComplete}
              onStudyTopic={handleStudyTopic}
            />
          )}

          {activeView === 'learn' && activeTopic && (
            <TopicLearning
              unitTitle={selectedUnit.title}
              topic={activeTopic}
              topicIndex={activeTopicIndex}
              totalTopics={orderedTopics.length}
              isCompleted={completedTopicIds.includes(activeTopic.id)}
              onPreviousTopic={() => {
                const prevTopic = orderedTopics[activeTopicIndex - 1];
                if (prevTopic) setSelectedTopicId(prevTopic.id);
              }}
              onNextTopic={() => {
                const nextTopic = orderedTopics[activeTopicIndex + 1];
                if (nextTopic) setSelectedTopicId(nextTopic.id);
              }}
              onBackToPlan={() => setActiveView('plan')}
              onGoToPractice={() => setActiveView('practice')}
            />
          )}

          {activeView === 'practice' && activeTopic && (
            <PracticeQuestions
              unitTitle={selectedUnit.title}
              topic={activeTopic}
              isCompleted={completedTopicIds.includes(activeTopic.id)}
              topicAttempts={practiceAttempts[activeTopic.id] ?? {}}
              onSaveAttempt={handleSaveAttempt}
              onMarkTopicComplete={handleMarkTopicComplete}
              onBackToLearn={() => setActiveView('learn')}
              onBackToPlan={() => setActiveView('plan')}
            />
          )}
        </main>
      </div>

      <footer className="foot">
        <span>MathsPath • Engineering Mathematics-I MVP</span>
        <span>Rahul Singh | Roll No. 2602003</span>
      </footer>
    </div>
  );
}
