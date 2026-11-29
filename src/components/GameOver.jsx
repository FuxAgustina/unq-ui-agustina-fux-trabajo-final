import { useState } from "react";

function GameOver({ score, wordsCount, onSave, onRestart, onBack }) {
    const [name, setName] = useState("");

      function handleSubmit(event) {
    event.preventDefault();

    const playerName = name.trim();

    if (!playerName) {
      return;
    }

    onSave(playerName);
  }

  return (
    <main className="game-over">
      <h1>Fin de la partida</h1>

      <p>Se terminó el tiempo.</p>

      <p>Palabras encadenadas: {wordsCount}</p>

      <p>Puntaje final: {score}</p>
      
      <form onSubmit={handleSubmit}>
        <label htmlFor="player-name">Nombre</label>

        <input
          id="player-name"
          type="text"
          value={name}
          onChange={(event) => setName(event.target.value)}
          maxLength={20}
          required
        />

        <button type="submit">Guardar puntaje</button>
      </form>
      
      <div>
        <button type="button" onClick={onRestart}>
          Jugar nuevamente
        </button>

        <button type="button" onClick={onBack}>
          Volver al inicio
        </button>
      </div>
    </main>
  );
}

export default GameOver;