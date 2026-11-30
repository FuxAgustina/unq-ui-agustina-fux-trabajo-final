function TimerBar({ timeLeft, maxTime = 15 }) {
  const percentage = (timeLeft / maxTime) * 100;

  return (
    <div className="timer">
      <div className="timer__label">
        <span>Tiempo restante</span>
        <strong>{timeLeft}s</strong>
      </div>

      <div className="timer__track">
        <div className="timer__fill" style={{ width: `${percentage}%` }} />
      </div>
    </div>
  );
}

export default TimerBar;
