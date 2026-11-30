function NotFound() {
  function goHome() {
    window.location.href = "/";
  }

  return (
    <main className="not-found">
      <h1>Página no encontrada</h1>
      <p>La página que buscás no existe.</p>
      <button type="button" onClick={goHome}>
        Volver al inicio
      </button>
    </main>
  );
}

export default NotFound;
