import { useState } from 'react';

const tabs = [
  { key: 'card', label: '单词卡片', icon: '📇' },
  { key: 'spelling', label: '拼写测试', icon: '✍️' },
  { key: 'quiz', label: '选择题', icon: '📝' },
  { key: 'stats', label: '学习统计', icon: '📊' },
  { key: 'wordlist', label: '单词本', icon: '📖' },
];

export default function Layout({ children, activeTab, onTabChange, wordLevel, onLevelChange }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="app-layout">
      <header className="app-header">
        <div className="header-left">
          <h1 className="app-title">英语单词背记</h1>
          <span className="app-subtitle">四六级词汇</span>
        </div>
        <div className="header-right">
          <select
            className="level-select"
            value={wordLevel}
            onChange={(e) => onLevelChange(e.target.value)}
          >
            <option value="all">全部词汇</option>
            <option value="cet4">四级词汇</option>
            <option value="cet6">六级词汇</option>
          </select>
          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="菜单"
          >
            <span className="menu-icon">{menuOpen ? '✕' : '☰'}</span>
          </button>
        </div>
      </header>

      <nav className={`app-nav ${menuOpen ? 'nav-open' : ''}`}>
        {tabs.map(tab => (
          <button
            key={tab.key}
            className={`nav-btn ${activeTab === tab.key ? 'nav-active' : ''}`}
            onClick={() => {
              onTabChange(tab.key);
              setMenuOpen(false);
            }}
          >
            <span className="nav-icon">{tab.icon}</span>
            <span className="nav-label">{tab.label}</span>
          </button>
        ))}
      </nav>

      <main className="app-main">
        {children}
      </main>
    </div>
  );
}

export { tabs };
