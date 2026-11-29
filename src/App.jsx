import { useState } from "react";
import Game from "./pages/Game.jsx";
import Home from "./pages/Home.jsx";

function App() {
  const [screen, setScreen] = useState("home");

  if (screen === "game") {
    return <Game onBack={() => setScreen("home")} />;
  }
  return <Home onStart={() => setScreen("game")} />;
}

export default App;