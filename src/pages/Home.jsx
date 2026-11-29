function Home({ onStart }) {
  return (
    <main className="home">
      <h1>Palabras encadenadas</h1>

      <p>
        Formá una cadena de palabras. Cada palabra nueva debe comenzar con la
        última letra de la palabra anterior.
      </p>

      <button type="button" onClick={onStart}>
        Jugar
      </button>
    </main>
  );
}

export default Home;