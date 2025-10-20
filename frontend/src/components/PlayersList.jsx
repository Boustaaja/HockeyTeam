import React, { useContext } from "react";
import { PlayerContext } from "../context/PlayerContext";
import { Card, Row, Col, Button } from "react-bootstrap";
import PlayerForm from "./PlayerForm";

const PlayersList = () => {
  // Gets player info from PlayerContext
  // players is a list of players, deletePlayers is a function for delete a player
  const { players, deletePlayer } = useContext(PlayerContext);

  // players are shown as Cards
  return (
    <>
      <div className="mb-3 text-center">
        <PlayerForm />
      </div>
      <Row className="g-4">
        {players.map((player) => (
          <Col key={player.id} xs={12} sm={6} md={4} lg={3}>
            <Card className="h-100">
              <Card.Img
                variant="top"
                src={player.photo_url}
                className="rounded-circle mx-auto mt-3"
              />
              <Card.Body>
                <Card.Title>
                  {player.first_name} {player.last_name}
                </Card.Title>
                {player.nickname && (
                  <Card.Subtitle className="mb-2 text-muted">
                    {player.nickname}
                  </Card.Subtitle>
                )}
                <Card.Text>
                  <strong>Position:</strong> {player.position}
                  <br />
                  <strong>Birth:</strong>{" "}
                  {new Date(player.birth_date).toISOString().split("T")[0]}
                  <br />
                  <strong>Weight:</strong> {player.weight} kg
                  <br />
                  {player.achievements && (
                    <>
                      <strong>Achievements:</strong> {player.achievements}
                    </>
                  )}
                </Card.Text>
                <div className="d-flex gap-2">
                  <PlayerForm player={player} />
                  <Button
                    className="flyers-btn mb-2"
                    size="md"
                    onClick={() => deletePlayer(player.id)}
                  >
                    Delete
                  </Button>
                </div>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </>
  );
};

export default PlayersList;
