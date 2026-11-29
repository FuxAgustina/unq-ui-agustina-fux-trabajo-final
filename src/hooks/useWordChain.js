import { useState } from "react";

function useWordChain() {
  const [words, setWords] = useState([]);

  const score = words.reduce(
    (totalScore, currentWord) => totalScore + currentWord.length,
    0,
  );

  function validateWord(word) {
    if (words.includes(word)) {
      return "La palabra ya fue utilizada.";
    }

    if (words.length > 0) {
      const lastWord = words[words.length - 1];
      const lastLetter = lastWord[lastWord.length - 1];

      if (!word.startsWith(lastLetter)) {
        return `La palabra debe comenzar con la letra "${lastLetter}".`;
      }
    }

    return null;
  }

  function addWord(word) {
    const error = validateWord(word);

    if (error) {
      return {
        success: false,
        error,
      };
    }

    setWords((currentWords) => [...currentWords, word]);

    return {
      success: true,
      error: null,
    };
  }

  function clearWords() {
    setWords([]);
  }

  return {
    words,
    score,
    validateWord,
    addWord,
    clearWords,
  };
}

export default useWordChain;