import { useState } from "react";
import useWordChain from "../hooks/useWordChain.js";

function Game({ onBack }) {
  const [word, setWord] = useState("");
  const [message, setMessage] = useState("");

  const { words, score, addWord } = useWordChain();

  function handleSubmit(event) {
    event.preventDefault();

    const newWord = word.trim().toLowerCase();

    if (!newWord) {
      return;
    }

    const result = addWord(newWord);

    if (!result.success) {
      setMessage(result.error);
      return;
    }

    setWord("");
    setMessage("");
  }

  return (
    <main className="game">
      <button type="button" onClick={onBack}>
        Volver
      </button>

      <h1>Partida</h1>

      <p>Puntaje: {score}</p>

      <p>Ingresá una palabra para comenzar la cadena.</p>

      <form onSubmit={handleSubmit}>
        <label htmlFor="word">Palabra</label>

        <input
          id="word"
          type="text"
          value={word}
          onChange={(event) => setWord(event.target.value)}
          autoComplete="off"
        />

        <button type="submit">Agregar</button>
      </form>

      {message && <p role="alert">{message}</p>}

      <section>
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
      </section>
    </main>
  );
}

export default Game;