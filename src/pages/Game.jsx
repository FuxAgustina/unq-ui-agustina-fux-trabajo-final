import { useState } from "react";

function Game({ onBack }) {
  const [word, setWord] = useState("");
  const [words, setWords] = useState([]);

  function handleSubmit(event) {
    event.preventDefault();

    const newWord = word.trim().toLowerCase();

    if (!newWord) {
      return;
    }

    setWords((currentWords) => [...currentWords, newWord]);
    setWord("");
  }

  return (
    <main className="game">
      <button type="button" onClick={onBack}>
        Volver
      </button>

      <h1>Partida</h1>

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