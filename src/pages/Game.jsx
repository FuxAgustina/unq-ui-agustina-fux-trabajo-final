import { useState } from "react";
import GameOver from "../components/GameOver.jsx";
import useTimer from "../hooks/useTimer.js";
import useWordChain from "../hooks/useWordChain.js";
import { wordExists } from "../services/wordService.js";
import TimerBar from "../components/TimerBar.jsx";
import Chain from "../components/Chain.jsx";

function Game({ onBack, onSaveScore }) {
  const [word, setWord] = useState("");
  const [message, setMessage] = useState("");
  const [checking, setChecking] = useState(false);

  const {
    words,
    score,
    validateWord,
    addWord,
    clearWords,
  } = useWordChain();

  const {
    timeLeft,
    gameOver,
    resetTimer,
    resetGame,
  } = useTimer();

  function handleRestart() {
    clearWords();
    resetGame();
    setWord("");
    setMessage("");
  }

  async function handleSubmit(event) {
    event.preventDefault();

    const newWord = word.trim().toLowerCase();

    if (!newWord || checking || gameOver) {
      return;
    }

    const localError = validateWord(newWord);

    if (localError) {
      setMessage(localError);
      return;
    }

    setChecking(true);
    setMessage("");

    try {
      const exists = await wordExists(newWord);

      if (!exists) {
        setMessage("La palabra no existe en el diccionario.");
        return;
      }

      addWord(newWord);
      resetTimer();
      setWord("");
      setMessage("");
    } catch {
      setMessage("No se pudo validar la palabra. Intentá nuevamente.");
    } finally {
      setChecking(false);
    }
  }

  if (gameOver) {
    return (
      <GameOver
        score={score}
        wordsCount={words.length}
        onSave={(name) => onSaveScore(name, score, words.length)}
        onRestart={handleRestart}
        onBack={onBack}
      />
    );
  }

  return (
    <main className="game">
      <h1>Partida</h1>

      <p className="game__score">Puntaje: {score}</p>

      <TimerBar timeLeft={timeLeft} />

      <p className="game__next-letter">
        {words.length === 0
          ? "Primera palabra: puede comenzar con cualquier letra."
          : `La siguiente palabra debe comenzar con: ${words[words.length - 1].slice(-1).toUpperCase()}`}
      </p>

      <p>Ingresá una palabra para comenzar la cadena.</p>

      <form onSubmit={handleSubmit}>
        <label htmlFor="word">Palabra</label>

        <input
          id="word"
          type="text"
          value={word}
          onChange={(event) => setWord(event.target.value)}
          autoComplete="off"
          disabled={checking}
        />

        <div className="game__form-actions">
          <button type="submit" disabled={checking}>
            {checking ? "Validando..." : "Agregar"}
          </button>

          <button type="button" onClick={onBack}>
            Volver
          </button>
        </div>
      </form>

      {message && <p role="alert">{message}</p>}

      <section className="game__chain-section">
        <h2>Tu cadena</h2>

        {words.length === 0 ? (
          <p>Todavía no ingresaste palabras.</p>
        ) : (
          <ol>
            {words.map((currentWord, index) => (
              <li key={`${currentWord}-${index}`}>{currentWord}</li>
            ))}
          </ol>
        )}
        <div className="game__new-chain">
          <Chain words={words} />
        </div>
      </section>
    </main>
  );
}

export default Game;
