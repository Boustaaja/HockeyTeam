import React from "react";
import { Container } from "react-bootstrap";
import { PlayerProvider } from "./context/PlayerContext";
import PlayersList from "./components/PlayersList";
import "./App.css";

function App() {
  return (
    <PlayerProvider>
      <Container className="my-5">
        <h1 className="flyers-title mb-4">Philadelphia Flyers Team</h1>
        <PlayersList />
      </Container>
    </PlayerProvider>
  );
}

export default App;
