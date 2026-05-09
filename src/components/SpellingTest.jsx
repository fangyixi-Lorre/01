import { useState, useCallback, useMemo } from 'react';

export default function SpellingTest({ words, getWordProgress, recordAnswer, getReviewWords }) {
  const [mode, setMode] = useState('all');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [input, setInput] = useState('');
  const [result, setResult] = useState(null);
  const [stats, setStats] = useState({ total: 0, correct: 0, wrong: 0 });

  const testWords = useMemo(() => {
    if (mode === 'weak') {
      return getReviewWords(words, 20);
    }
    return [...words].sort(() => Math.random() - 0.5);
  }, [words, mode, getReviewWords]);

  const currentWord = testWords[currentIndex];

  const handleSubmit = useCallback((e) => {
    e?.preventDefault();
    if (!input.trim()) return;

    const isCorrect = input.trim().toLowerCase() === currentWord.word.toLowerCase();
    setResult(isCorrect);
    setStats(s => ({
      total: s.total + 1,
      correct: s.correct + (isCorrect ? 1 : 0),
      wrong: s.wrong + (isCorrect ? 0 : 1),
    }));
    recordAnswer(currentWord.id, isCorrect);
  }, [input, currentWord, recordAnswer]);

  const handleNext = useCallback(() => {
    setInput('');
    setResult(null);
    if (currentIndex < testWords.length - 1) {
      setCurrentIndex(i => i + 1);
    } else {
      setCurrentIndex(0);
    }
  }, [currentIndex, testWords.length]);

  const handleSkip = useCallback(() => {
    setResult(false);
    recordAnswer(currentWord.id, false);
    setTimeout(handleNext, 1000);
  }, [currentWord, recordAnswer, handleNext]);

  const correctRate = stats.total > 0 ? ((stats.correct / stats.total) * 100).toFixed(1) : '0';

  if (testWords.length === 0) {
    return <div className="empty-state"><p>暂无可测试的单词</p></div>;
  }

  return (
    <div className="spelling-test">
      <div className="test-mode-toggle">
        <button
          className={`mode-btn ${mode === 'all' ? 'mode-active' : ''}`}
          onClick={() => { setMode('all'); setCurrentIndex(0); setResult(null); setInput(''); }}
        >
          全部单词
        </button>
        <button
          className={`mode-btn ${mode === 'weak' ? 'mode-active' : ''}`}
          onClick={() => { setMode('weak'); setCurrentIndex(0); setResult(null); setInput(''); }}
        >
          重点复习
        </button>
      </div>

      <div className="spelling-card">
        <div className="spelling-progress">
          第 {currentIndex + 1} / {testWords.length} 题
        </div>

        <div className="spelling-prompt">
          <p className="spelling-meaning">{currentWord.meaning}</p>
          {result === false && (
            <p className="spelling-hint">首字母：{currentWord.word[0]}</p>
          )}
        </div>

        <form onSubmit={handleSubmit} className="spelling-form">
          <input
            type="text"
            className={`spelling-input ${result === true ? 'input-correct' : result === false ? 'input-wrong' : ''}`}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="输入英文单词..."
            disabled={result !== null}
            autoFocus
          />
          {result === null && (
            <div className="spelling-actions">
              <button type="submit" className="btn-primary" disabled={!input.trim()}>
                提交
              </button>
              <button type="button" className="btn-secondary" onClick={handleSkip}>
                跳过
              </button>
            </div>
          )}
        </form>

        {result !== null && (
          <div className={`spelling-result ${result ? 'result-correct' : 'result-wrong'}`}>
            <p>{result ? '✓ 回答正确！' : '✗ 回答错误'}</p>
            {!result && (
              <p className="result-answer">正确答案：<strong>{currentWord.word}</strong></p>
            )}
            <p className="result-meaning">{currentWord.meaning}</p>
            <button className="btn-primary" onClick={handleNext}>
              {currentIndex < testWords.length - 1 ? '下一题 →' : '重新开始'}
            </button>
          </div>
        )}
      </div>

      <div className="spelling-stats">
        <div className="stat-item">
          <span className="stat-num">{stats.total}</span>
          <span className="stat-label">已答题</span>
        </div>
        <div className="stat-item">
          <span className="stat-num stat-correct">{stats.correct}</span>
          <span className="stat-label">正确</span>
        </div>
        <div className="stat-item">
          <span className="stat-num stat-wrong">{stats.wrong}</span>
          <span className="stat-label">错误</span>
        </div>
        <div className="stat-item">
          <span className="stat-num">{correctRate}%</span>
          <span className="stat-label">正确率</span>
        </div>
      </div>
    </div>
  );
}
