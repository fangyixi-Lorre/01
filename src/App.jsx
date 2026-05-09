import { useState } from 'react';
import Layout from './components/Layout';
import CardBrowse from './components/CardBrowse';
import SpellingTest from './components/SpellingTest';
import MultipleChoice from './components/MultipleChoice';
import Stats from './components/Stats';
import WordList from './components/WordList';
import { getWordsByLevel } from './data';
import useWordProgress from './hooks/useWordProgress';
import './App.css';

export default function App() {
  const [activeTab, setActiveTab] = useState('card');
  const [wordLevel, setWordLevel] = useState('all');
  const {
    getWordProgress,
    markWord,
    recordAnswer,
    getReviewWords,
    todayStats,
    overallStats,
    PROFICIENCY,
  } = useWordProgress();

  const words = getWordsByLevel(wordLevel);

  const renderContent = () => {
    switch (activeTab) {
      case 'card':
        return (
          <CardBrowse
            words={words}
            getWordProgress={getWordProgress}
            markWord={markWord}
            PROFICIENCY={PROFICIENCY}
          />
        );
      case 'spelling':
        return (
          <SpellingTest
            words={words}
            getWordProgress={getWordProgress}
            recordAnswer={recordAnswer}
            getReviewWords={getReviewWords}
          />
        );
      case 'quiz':
        return (
          <MultipleChoice
            words={words}
            getWordProgress={getWordProgress}
            recordAnswer={recordAnswer}
            getReviewWords={getReviewWords}
          />
        );
      case 'stats':
        return (
          <Stats
            todayStats={todayStats}
            overallStats={overallStats}
            words={words}
          />
        );
      case 'wordlist':
        return (
          <WordList
            words={words}
            getWordProgress={getWordProgress}
            PROFICIENCY={PROFICIENCY}
          />
        );
      default:
        return null;
    }
  };

  return (
    <Layout
      activeTab={activeTab}
      onTabChange={setActiveTab}
      wordLevel={wordLevel}
      onLevelChange={setWordLevel}
    >
      {renderContent()}
    </Layout>
  );
}
