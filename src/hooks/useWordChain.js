import { useState } from "react";

function useWordChain() {
  const [words, setWords] = useState([]);

  const score = words.reduce(
    (totalScore, currentWord) => totalScore + currentWord.length,
    0,
  );

  function addWord(word) {
    setWords((currentWords) => [...currentWords, word]);
  }

  function clearWords() {
    setWords([]);
  }

  return {
    words,
    score,
    addWord,
    clearWords,
  };
}

export default useWordChain;