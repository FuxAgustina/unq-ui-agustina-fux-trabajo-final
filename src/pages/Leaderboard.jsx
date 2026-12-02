function Leaderboard({ entries, onBack }) {
  return (
    <main className="leaderboard">
      <button type="button" onClick={onBack}>
        Volver
      </button>

      <h1>Ranking</h1>

      {entries.length === 0 ? (
        <p>Todavía no hay puntajes registrados.</p>
      ) : (
        <ol className="leaderboard__list">
          {entries.map((entry, index) => (
            <li
              className="leaderboard__item"
              key={entry.id ?? `${entry.name}-${entry.score}-${index}`}
            >
              <span className="leaderboard__position">{index + 1}.</span>
              <span className="leaderboard__name">{entry.name}</span>
              <span className="leaderboard__words">{entry.wordsCount} palabras</span>
              <strong className="leaderboard__score">{entry.score} puntos</strong>
            </li>
          ))}
        </ol>
      )}
    </main>
  );
}

export default Leaderboard;
