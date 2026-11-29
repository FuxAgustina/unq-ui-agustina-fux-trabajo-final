function GameOver({ score, wordsCount, onRestart, onBack }) {
  return (
    <main className="game-over">
      <h1>Fin de la partida</h1>

      <p>Se terminó el tiempo.</p>

      <p>Palabras encadenadas: {wordsCount}</p>

      <p>Puntaje final: {score}</p>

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