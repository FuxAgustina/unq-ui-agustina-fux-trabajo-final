import { useState } from "react";
import useWordChain from "../hooks/useWordChain.js";
import { wordExists } from "../services/wordService.js";

function Game({ onBack }) {
  const [word, setWord] = useState("");
  const [message, setMessage] = useState("");
  const [checking, setChecking] = useState(false);
  const { words, score, validateWord, addWord } = useWordChain();

  async function handleSubmit(event) {
    event.preventDefault();

    const newWord = word.trim().toLowerCase();

    if (!newWord || checking) {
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
      setWord("");
      setMessage("");
    } catch {
      setMessage("No se pudo validar la palabra. Intentá nuevamente.");
    } finally {
      setChecking(false);
    }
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
          disabled={checking}
        />

        <button type="submit" disabled={checking}>
            {checking ? "Validando..." : "Agregar"}
        </button>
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