import { useState, useMemo } from 'react';

export default function WordList({ words, getWordProgress, PROFICIENCY }) {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const [sortBy, setSortBy] = useState('default');

  const filteredWords = useMemo(() => {
    let result = [...words];

    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(w =>
        w.word.toLowerCase().includes(q) ||
        w.meaning.includes(q)
      );
    }

    if (filter !== 'all') {
      result = result.filter(w => {
        const wp = getWordProgress(w.id);
        return wp.proficiency === filter;
      });
    }

    if (sortBy === 'proficiency') {
      const order = { new: 0, familiar: 1, mastered: 2 };
      result.sort((a, b) => {
        const pa = order[getWordProgress(a.id).proficiency] || 0;
        const pb = order[getWordProgress(b.id).proficiency] || 0;
        return pa - pb;
      });
    } else if (sortBy === 'alpha') {
      result.sort((a, b) => a.word.localeCompare(b.word));
    }

    return result;
  }, [words, search, filter, sortBy, getWordProgress]);

  const getProficiencyLabel = (proficiency) => {
    switch (proficiency) {
      case PROFICIENCY.MASTERED: return '熟练';
      case PROFICIENCY.FAMILIAR: return '模糊';
      default: return '未学';
    }
  };

  const getProficiencyClass = (proficiency) => {
    switch (proficiency) {
      case PROFICIENCY.MASTERED: return 'badge-mastered';
      case PROFICIENCY.FAMILIAR: return 'badge-familiar';
      default: return 'badge-new';
    }
  };

  return (
    <div className="wordlist-page">
      <h2 className="section-title">单词本</h2>

      <div className="wordlist-controls">
        <input
          type="text"
          className="wordlist-search"
          placeholder="搜索单词或释义..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <div className="wordlist-filters">
          <select value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option value="all">全部</option>
            <option value={PROFICIENCY.NEW}>未学</option>
            <option value={PROFICIENCY.FAMILIAR}>模糊</option>
            <option value={PROFICIENCY.MASTERED}>熟练</option>
          </select>
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value="default">默认排序</option>
            <option value="alpha">按字母排序</option>
            <option value="proficiency">按掌握程度</option>
          </select>
        </div>
      </div>

      {filteredWords.length === 0 ? (
        <div className="empty-state">
          <p>没有找到匹配的单词</p>
        </div>
      ) : (
        <div className="wordlist-grid">
          {filteredWords.map(word => {
            const wp = getWordProgress(word.id);
            return (
              <div key={word.id} className="wordlist-item">
                <div className="wordlist-left">
                  <span className="wordlist-word">{word.word}</span>
                  <span className="wordlist-phonetic">{word.phonetic}</span>
                </div>
                <div className="wordlist-center">
                  <span className="wordlist-meaning">{word.meaning}</span>
                </div>
                <div className="wordlist-right">
                  <span className={`wordlist-badge ${getProficiencyClass(wp.proficiency)}`}>
                    {getProficiencyLabel(wp.proficiency)}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
