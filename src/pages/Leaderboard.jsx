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
        <ol>
          {entries.map((entry) => (
            <li key={entry.id}>
              <span>{entry.name}</span>
              <span>{entry.score} puntos</span>
            </li>
          ))}
        </ol>
      )}
    </main>
  );
}

export default Leaderboard;