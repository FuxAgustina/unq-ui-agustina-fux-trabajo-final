import { useState } from "react";

const STORAGE_KEY = "word-chain-leaderboard";
const MAX_ENTRIES = 10;

function getSavedEntries() {
  const savedEntries = localStorage.getItem(STORAGE_KEY);

  if (!savedEntries) {
    return [];
  }

  try {
    const entries = JSON.parse(savedEntries);

    return Array.isArray(entries) ? entries : [];
  } catch {
    localStorage.removeItem(STORAGE_KEY);
    return [];
  }
}

function useLeaderboard() {
  const [entries, setEntries] = useState(getSavedEntries);

  function addEntry(name, score, wordsCount) {
    const newEntry = {
      id: crypto.randomUUID(),
      name,
      score,
      wordsCount,
    };

    const updatedEntries = [...entries, newEntry]
      .sort((firstEntry, secondEntry) => secondEntry.score - firstEntry.score)
      .slice(0, MAX_ENTRIES);

    setEntries(updatedEntries);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedEntries));
  }

  function clearEntries() {
    setEntries([]);
    localStorage.removeItem(STORAGE_KEY);
  }

  return {
    entries,
    addEntry,
    clearEntries,
  };
}

export default useLeaderboard;
