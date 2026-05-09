import { useState, useCallback, useMemo } from 'react';

function shuffleArray(arr) {
  const shuffled = [...arr];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

export default function MultipleChoice({ words, getWordProgress, recordAnswer, getReviewWords }) {
  const [mode, setMode] = useState('all');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [answered, setAnswered] = useState(0);
  const [correct, setCorrect] = useState(0);

  const testWords = useMemo(() => {
    if (mode === 'weak') {
      return getReviewWords(words, 20);
    }
    return shuffleArray(words);
  }, [words, mode, getReviewWords]);

  const currentWord = testWords[currentIndex];

  const options = useMemo(() => {
    if (!currentWord) return [];
    const wrongOptions = words
      .filter(w => w.id !== currentWord.id)
      .sort(() => Math.random() - 0.5)
      .slice(0, 3)
      .map(w => w.meaning);

    return shuffleArray([currentWord.meaning, ...wrongOptions]);
  }, [currentWord, words]);

  const handleSelect = useCallback((option) => {
    if (selected !== null) return;
    setSelected(option);
    const isCorrect = option === currentWord.meaning;
    if (isCorrect) setCorrect(c => c + 1);
    setAnswered(a => a + 1);
    recordAnswer(currentWord.id, isCorrect);
  }, [selected, currentWord, recordAnswer]);

  const handleNext = useCallback(() => {
    setSelected(null);
    if (currentIndex < testWords.length - 1) {
      setCurrentIndex(i => i + 1);
    } else {
      setCurrentIndex(0);
      setAnswered(0);
      setCorrect(0);
    }
  }, [currentIndex, testWords.length]);

  const correctRate = answered > 0 ? ((correct / answered) * 100).toFixed(1) : '0';

  if (!currentWord || testWords.length === 0) {
    return <div className="empty-state"><p>暂无可测试的单词</p></div>;
  }

  return (
    <div className="multiple-choice">
      <div className="test-mode-toggle">
        <button
          className={`mode-btn ${mode === 'all' ? 'mode-active' : ''}`}
          onClick={() => { setMode('all'); setCurrentIndex(0); setSelected(null); }}
        >
          全部单词
        </button>
        <button
          className={`mode-btn ${mode === 'weak' ? 'mode-active' : ''}`}
          onClick={() => { setMode('weak'); setCurrentIndex(0); setSelected(null); }}
        >
          重点复习
        </button>
      </div>

      <div className="quiz-card">
        <div className="quiz-progress">
          第 {currentIndex + 1} / {testWords.length} 题
        </div>

        <h2 className="quiz-word">{currentWord.word}</h2>
        <p className="quiz-phonetic">{currentWord.phonetic}</p>
        <p className="quiz-question">请选择正确的中文释义：</p>

        <div className="quiz-options">
          {options.map((option, i) => {
            let btnClass = 'quiz-option';
            if (selected !== null) {
              if (option === currentWord.meaning) btnClass += ' option-correct';
              else if (option === selected) btnClass += ' option-wrong';
            }
            return (
              <button
                key={i}
                className={btnClass}
                onClick={() => handleSelect(option)}
                disabled={selected !== null}
              >
                <span className="option-letter">{String.fromCharCode(65 + i)}</span>
                <span className="option-text">{option}</span>
              </button>
            );
          })}
        </div>

        {selected !== null && (
          <div className="quiz-feedback">
            <p className={selected === currentWord.meaning ? 'feedback-correct' : 'feedback-wrong'}>
              {selected === currentWord.meaning ? '✓ 回答正确！' : '✗ 回答错误'}
            </p>
            <p className="feedback-example">{currentWord.example}</p>
            <p className="feedback-example-cn">{currentWord.exampleCn}</p>
            <button className="btn-primary" onClick={handleNext}>
              {currentIndex < testWords.length - 1 ? '下一题 →' : '重新开始'}
            </button>
          </div>
        )}
      </div>

      <div className="spelling-stats">
        <div className="stat-item">
          <span className="stat-num">{answered}</span>
          <span className="stat-label">已答题</span>
        </div>
        <div className="stat-item">
          <span className="stat-num stat-correct">{correct}</span>
          <span className="stat-label">正确</span>
        </div>
        <div className="stat-item">
          <span className="stat-num stat-wrong">{answered - correct}</span>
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
