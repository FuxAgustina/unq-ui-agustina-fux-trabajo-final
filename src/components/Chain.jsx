function Chain({ words }) {
  if (words.length === 0) {
    return (
      <p className="chain__empty">
        Ingresa una palabra para comenzar la cadena.
      </p>
    );
  }

  return (
    <ol className="chain">
      {words.map((word, index) => (
        <li className="chain__item" key={`${word}-${index}`}>
          <span>{word}</span>
          {index < words.length - 1 && (
            <span className="chain__arrow" aria-hidden="true">-&gt;</span>
          )}
        </li>
      ))}
    </ol>
  );
}

export default Chain;
