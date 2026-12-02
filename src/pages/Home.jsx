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

      <section className="home__instructions" aria-labelledby="instructions-title">
        <h2 id="instructions-title">Como se juega</h2>
        <ol>
          <li>Escriba una palabra valida para comenzar.</li>
          <li>La siguiente debe empezar con la ultima letra de la anterior.</li>
          <li>Cada palabra suma puntos segun su cantidad de letras.</li>
          <li>Tienes 15 segundos para encontrar la proxima palabra.</li>
        </ol>
      </section>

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
