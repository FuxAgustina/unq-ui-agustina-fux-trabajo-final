import { useEffect, useState } from "react";

const TURN_SECONDS = 15;

function useTimer() {
  const [timeLeft, setTimeLeft] = useState(TURN_SECONDS);
  const [started, setStarted] = useState(false);
  const gameOver = started && timeLeft === 0;

  useEffect(() => {
    if (!started || timeLeft === 0) {
      return undefined;
    }

    const intervalId = setInterval(() => {
      setTimeLeft((currentTime) => {
        return Math.max(currentTime - 1, 0);
      });
    }, 1000);

    return () => clearInterval(intervalId);
  }, [started, timeLeft]);

  function resetTimer() {
    setTimeLeft(TURN_SECONDS);
    setStarted(true);
  }

  function resetGame() {
    setTimeLeft(TURN_SECONDS);
    setStarted(false);
  }

  return {
    timeLeft,
    gameOver,
    resetTimer,
    resetGame,
  };
}

export default useTimer;
