const STORAGE_KEY = 'mathspath_mvp_v1';

export interface QuestionAttempt {
  submitted: string;
  isCorrect: boolean;
}

export interface SavedState {
  selectedUnitId: string;
  completedTopicIds: string[];
  practiceAttempts: Record<string, Record<string, QuestionAttempt>>;
}

function sanitizeAttempts(
  raw: unknown
): Record<string, Record<string, QuestionAttempt>> {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return {};
  }

  const cleaned: Record<string, Record<string, QuestionAttempt>> = {};
  for (const [topicId, topicMap] of Object.entries(raw)) {
    if (!topicMap || typeof topicMap !== 'object' || Array.isArray(topicMap)) {
      continue;
    }
    const cleanedTopic: Record<string, QuestionAttempt> = {};
    for (const [questionId, attempt] of Object.entries(topicMap)) {
      if (
        attempt &&
        typeof attempt === 'object' &&
        typeof (attempt as QuestionAttempt).submitted === 'string' &&
        typeof (attempt as QuestionAttempt).isCorrect === 'boolean'
      ) {
        cleanedTopic[questionId] = {
          submitted: (attempt as QuestionAttempt).submitted,
          isCorrect: (attempt as QuestionAttempt).isCorrect,
        };
      }
    }
    if (Object.keys(cleanedTopic).length > 0) {
      cleaned[topicId] = cleanedTopic;
    }
  }
  return cleaned;
}

export function loadSavedState(defaultUnitId: string): SavedState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return {
        selectedUnitId: defaultUnitId,
        completedTopicIds: [],
        practiceAttempts: {},
      };
    }

    const parsed = JSON.parse(raw) as Partial<SavedState>;
    return {
      selectedUnitId:
        typeof parsed.selectedUnitId === 'string' && parsed.selectedUnitId
          ? parsed.selectedUnitId
          : defaultUnitId,
      completedTopicIds: Array.isArray(parsed.completedTopicIds)
        ? parsed.completedTopicIds.filter((id): id is string => typeof id === 'string')
        : [],
      practiceAttempts: sanitizeAttempts(parsed.practiceAttempts),
    };
  } catch {
    return {
      selectedUnitId: defaultUnitId,
      completedTopicIds: [],
      practiceAttempts: {},
    };
  }
}

export function saveState(state: SavedState): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage errors if localStorage is unavailable or full.
  }
}
