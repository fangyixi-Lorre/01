import cet4Words from './cet4';
import cet6Words from './cet6';

export const getWordsByLevel = (level) => {
  switch (level) {
    case 'cet4':
      return cet4Words;
    case 'cet6':
      return cet6Words;
    case 'all':
    default:
      return [...cet4Words, ...cet6Words];
  }
};

export const getWordById = (id) => {
  const allWords = [...cet4Words, ...cet6Words];
  return allWords.find(word => word.id === id);
};

export { cet4Words, cet6Words };
