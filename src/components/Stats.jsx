export default function Stats({ todayStats, overallStats, words }) {
  const { studied, correct, total } = todayStats;
  const todayRate = total > 0 ? ((correct / total) * 100).toFixed(1) : '0';

  const { mastered, familiar, newWord, totalReviewed } = overallStats;

  const totalWords = words.length;
  const coverage = totalWords > 0 ? ((totalReviewed / totalWords) * 100).toFixed(1) : '0';

  return (
    <div className="stats-page">
      <h2 className="section-title">学习统计</h2>

      <div className="stats-grid">
        <div className="stats-card today-card">
          <h3>今日学习</h3>
          <div className="stats-data">
            <div className="stats-row">
              <div className="stats-item">
                <span className="stats-value">{studied}</span>
                <span className="stats-desc">新学单词</span>
              </div>
              <div className="stats-item">
                <span className="stats-value">{total}</span>
                <span className="stats-desc">总答题</span>
              </div>
            </div>
            <div className="stats-row">
              <div className="stats-item">
                <span className="stats-value stats-green">{correct}</span>
                <span className="stats-desc">正确</span>
              </div>
              <div className="stats-item">
                <span className="stats-value stats-orange">{total - correct}</span>
                <span className="stats-desc">错误</span>
              </div>
            </div>
          </div>
          <div className="stats-rate">
            <div className="rate-bar">
              <div className="rate-fill" style={{ width: `${todayRate}%` }} />
            </div>
            <span className="rate-text">正确率 {todayRate}%</span>
          </div>
        </div>

        <div className="stats-card overall-card">
          <h3>总体进展</h3>
          <div className="stats-data">
            <div className="stats-row">
              <div className="stats-item">
                <span className="stats-value">{totalReviewed}</span>
                <span className="stats-desc">已学习</span>
              </div>
              <div className="stats-item">
                <span className="stats-value">{totalWords}</span>
                <span className="stats-desc">总词汇</span>
              </div>
            </div>
          </div>
          <div className="stats-rate">
            <div className="rate-bar">
              <div className="rate-fill progress-fill" style={{ width: `${coverage}%` }} />
            </div>
            <span className="rate-text">总进度 {coverage}%</span>
          </div>
        </div>
      </div>

      <h2 className="section-title">掌握程度</h2>
      <div className="proficiency-grid">
        <div className="prof-card prof-mastered">
          <span className="prof-count">{mastered}</span>
          <span className="prof-tag">已掌握</span>
        </div>
        <div className="prof-card prof-familiar">
          <span className="prof-count">{familiar}</span>
          <span className="prof-tag">较熟悉</span>
        </div>
        <div className="prof-card prof-new">
          <span className="prof-count">{newWord}</span>
          <span className="prof-tag">未学习</span>
        </div>
      </div>

      <h2 className="section-title">学习建议</h2>
      <div className="tips-card">
        {totalWords === 0 ? (
          <p>开始学习吧！前往单词卡片浏览词汇。</p>
        ) : newWord > 0 ? (
          <p>你有 <strong>{newWord}</strong> 个单词尚未学习，建议使用单词卡片模式浏览学习。</p>
        ) : familiar > 0 ? (
          <p>你有 <strong>{familiar}</strong> 个单词较熟悉但未完全掌握，建议使用拼写和选择题模式巩固。</p>
        ) : (
          <p>太棒了！你已经掌握了所有单词，继续复习以保持记忆！</p>
        )}
      </div>
    </div>
  );
}
