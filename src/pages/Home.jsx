import Trident from "../components/Trident.jsx";

function Home({ onStart, onLeaderboard }) {
  return (
    <main className="home">
      <div className="home__icon">
        <Trident size={86} />
      </div>
      <h1>Palabras encadenadas</h1>

      <p>
        Formá una cadena de palabras. Cada palabra nueva debe comenzar con la
        última letra de la palabra anterior.
      </p>

      <button type="button" onClick={onStart}>
        Jugar
      </button>

      <button type="button" onClick={onLeaderboard}>
        Ver ranking
      </button>
      
    </main>
  );
}

export default Home;
