import { useState } from "react";

function normalize(word) {
  return word
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u0302\u0304-\u036f]/g, "")
    .normalize("NFC");
}

function useWordChain() {
  const [words, setWords] = useState([]);

  const score = words.reduce(
    (totalScore, currentWord) => totalScore + currentWord.length,
    0,
  );

  function validateWord(word) {
    const normalizedWord = normalize(word);

    if (words.some((usedWord) => normalize(usedWord) === normalizedWord)) {
      return "La palabra ya fue utilizada.";
    }

    if (words.length > 0) {
      const lastWord = words[words.length - 1];
      const lastLetter = normalize(lastWord).slice(-1);

      if (!normalizedWord.startsWith(lastLetter)) {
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
