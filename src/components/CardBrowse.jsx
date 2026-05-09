import { useState, useCallback } from 'react';

export default function CardBrowse({ words, getWordProgress, markWord, PROFICIENCY }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const currentWord = words[currentIndex];
  const progress = currentWord ? getWordProgress(currentWord.id) : null;

  const handlePrev = useCallback(() => {
    setCurrentIndex(i => Math.max(0, i - 1));
    setFlipped(false);
  }, []);

  const handleNext = useCallback(() => {
    setCurrentIndex(i => Math.min(words.length - 1, i + 1));
    setFlipped(false);
  }, [words.length]);

  const handleFlip = useCallback(() => {
    setFlipped(f => !f);
  }, []);

  if (!currentWord) {
    return (
      <div className="empty-state">
        <p>暂无可学习的单词</p>
      </div>
    );
  }

  return (
    <div className="card-browse">
      <div className="card-progress-bar">
        <div
          className="card-progress-fill"
          style={{ width: `${((currentIndex + 1) / words.length) * 100}%` }}
        />
        <span className="card-progress-text">
          {currentIndex + 1} / {words.length}
        </span>
      </div>

      <div className={`flashcard ${flipped ? 'flipped' : ''}`} onClick={handleFlip}>
        <div className="flashcard-inner">
          <div className="flashcard-front">
            <h2 className="card-word">{currentWord.word}</h2>
            <p className="card-phonetic">{currentWord.phonetic}</p>
            <p className="card-hint">点击翻转查看释义</p>
          </div>
          <div className="flashcard-back">
            <h2 className="card-word">{currentWord.word}</h2>
            <p className="card-phonetic">{currentWord.phonetic}</p>
            <p className="card-meaning">{currentWord.meaning}</p>
            <div className="card-example">
              <p className="card-example-en">{currentWord.example}</p>
              <p className="card-example-cn">{currentWord.exampleCn}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="card-proficiency">
        <p className="proficiency-label">掌握程度：</p>
        <div className="proficiency-btns">
          {[
            { key: PROFICIENCY.NEW, label: '未学', cls: 'btn-new' },
            { key: PROFICIENCY.FAMILIAR, label: '模糊', cls: 'btn-familiar' },
            { key: PROFICIENCY.MASTERED, label: '熟练', cls: 'btn-mastered' },
          ].map(p => (
            <button
              key={p.key}
              className={`proficiency-btn ${p.cls} ${progress?.proficiency === p.key ? 'active' : ''}`}
              onClick={(e) => {
                e.stopPropagation();
                markWord(currentWord.id, p.key);
              }}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      <div className="card-nav">
        <button className="card-nav-btn" onClick={handlePrev} disabled={currentIndex === 0}>
          ← 上一个
        </button>
        <button className="card-nav-btn" onClick={handleNext} disabled={currentIndex === words.length - 1}>
          下一个 →
        </button>
      </div>
    </div>
  );
}
