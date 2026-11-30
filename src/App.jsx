import { useState } from "react";
import Leaderboard from "./pages/Leaderboard.jsx";
import Game from "./pages/Game.jsx";
import Home from "./pages/Home.jsx";
import useLeaderboard from "./hooks/useLeaderboard.js";
import NotFound from "./components/NotFound.jsx";

function App() {
  const [screen, setScreen] = useState("home");
  const { entries, addEntry } = useLeaderboard();

  if (window.location.pathname !== "/" && window.location.pathname !== "/index.html") {
    return <NotFound />;
  }

  function handleSaveScore(name, score, wordsCount) {
    addEntry(name, score, wordsCount);
    setScreen("leaderboard");
  }

  if (screen === "game") {
    return (
      <Game
        onBack={() => setScreen("home")}
        onSaveScore={handleSaveScore}
      />
    );
  }

    if (screen === "leaderboard") {
    return (
      <Leaderboard
        entries={entries}
        onBack={() => setScreen("home")}
      />
    );
  }

  return (
    <Home
      onStart={() => setScreen("game")}
      onLeaderboard={() => setScreen("leaderboard")}
    />
  );

}

export default App;
