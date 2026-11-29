import { useEffect, useState } from "react";

const TURN_SECONDS = 15;

function useTimer() {
  const [timeLeft, setTimeLeft] = useState(TURN_SECONDS);
  const [started, setStarted] = useState(false);
  const [gameOver, setGameOver] = useState(false);

  useEffect(() => {
    if (!started || gameOver) {
      return undefined;
    }

    const intervalId = setInterval(() => {
      setTimeLeft((currentTime) => {
        if (currentTime <= 1) {
          setGameOver(true);
          return 0;
        }

        return currentTime - 1;
      });
    }, 1000);

    return () => clearInterval(intervalId);
  }, [started, gameOver]);

  function resetTimer() {
    setTimeLeft(TURN_SECONDS);
    setStarted(true);
    setGameOver(false);
  }

  function resetGame() {
    setTimeLeft(TURN_SECONDS);
    setStarted(false);
    setGameOver(false);
  }

  return {
    timeLeft,
    gameOver,
    resetTimer,
    resetGame,
  };
}

export default useTimer;