import { useCallback, useMemo } from 'react';
import useLocalStorage from './useLocalStorage';

const PROFICIENCY = {
  NEW: 'new',
  FAMILIAR: 'familiar',
  MASTERED: 'mastered',
};

function getTodayKey() {
  return new Date().toISOString().split('T')[0];
}

export default function useWordProgress() {
  const [progress, setProgress] = useLocalStorage('vocab_progress', {});
  const [dailyStats, setDailyStats] = useLocalStorage('vocab_daily_stats', {});

  const todayKey = getTodayKey();

  const getWordProgress = useCallback((wordId) => {
    return progress[wordId] || { proficiency: PROFICIENCY.NEW, reviewCount: 0, correctCount: 0, wrongCount: 0 };
  }, [progress]);

  const updateWordProgress = useCallback((wordId, updates) => {
    setProgress(prev => ({
      ...prev,
      [wordId]: {
        ...prev[wordId],
        ...updates,
        lastReview: new Date().toISOString(),
      },
    }));
  }, [setProgress]);

  const markWord = useCallback((wordId, proficiency) => {
    updateWordProgress(wordId, { proficiency });
  }, [updateWordProgress]);

  const recordAnswer = useCallback((wordId, isCorrect) => {
    const wp = getWordProgress(wordId);

    const newProficiency = isCorrect
      ? (wp.proficiency === PROFICIENCY.NEW ? PROFICIENCY.FAMILIAR :
         wp.proficiency === PROFICIENCY.FAMILIAR ? PROFICIENCY.MASTERED :
         PROFICIENCY.MASTERED)
      : PROFICIENCY.NEW;

    updateWordProgress(wordId, {
      proficiency: newProficiency,
      reviewCount: (wp.reviewCount || 0) + 1,
      correctCount: (wp.correctCount || 0) + (isCorrect ? 1 : 0),
      wrongCount: (wp.wrongCount || 0) + (isCorrect ? 0 : 1),
    });

    setDailyStats(prev => {
      const today = prev[todayKey] || { studied: 0, correct: 0, total: 0 };
      return {
        ...prev,
        [todayKey]: {
          studied: today.studied + (wp.proficiency === PROFICIENCY.NEW ? 1 : 0),
          correct: today.correct + (isCorrect ? 1 : 0),
          total: today.total + 1,
        },
      };
    });
  }, [getWordProgress, updateWordProgress, setDailyStats, todayKey]);

  const getReviewWords = useCallback((words, count = 10) => {
    const scored = words.map(word => {
      const wp = getWordProgress(word.id);
      let score;
      switch (wp.proficiency) {
        case PROFICIENCY.MASTERED:
          score = 1;
          break;
        case PROFICIENCY.FAMILIAR:
          score = 3;
          break;
        case PROFICIENCY.NEW:
        default:
          score = 5;
          break;
      }
      if (wp.wrongCount > 0) score += wp.wrongCount * 2;
      return { word, score };
    });

    scored.sort((a, b) => b.score - a.score);

    const top = scored.slice(0, count);
    const rest = scored.slice(count);

    const shuffled = [...top, ...rest]
      .sort(() => Math.random() - 0.5)
      .slice(0, count);

    return shuffled.map(item => item.word);
  }, [getWordProgress]);

  const todayStats = useMemo(() => {
    return dailyStats[todayKey] || { studied: 0, correct: 0, total: 0 };
  }, [dailyStats, todayKey]);

  const overallStats = useMemo(() => {
    const wordIds = Object.keys(progress);
    let mastered = 0, familiar = 0, newWord = 0;

    wordIds.forEach(id => {
      const wp = progress[id];
      switch (wp.proficiency) {
        case PROFICIENCY.MASTERED:
          mastered++;
          break;
        case PROFICIENCY.FAMILIAR:
          familiar++;
          break;
        default:
          newWord++;
          break;
      }
    });

    const totalReviewed = wordIds.length;
    const totalCorrect = wordIds.reduce((sum, id) => sum + (progress[id].correctCount || 0), 0);
    const totalAttempts = wordIds.reduce((sum, id) => sum + (progress[id].wrongCount || 0) + (progress[id].correctCount || 0), 0);

    return { mastered, familiar, newWord, totalReviewed, totalCorrect, totalAttempts };
  }, [progress]);

  return {
    progress,
    getWordProgress,
    markWord,
    recordAnswer,
    getReviewWords,
    todayStats,
    overallStats,
    PROFICIENCY,
  };
}
