import React, { useState, useContext } from "react";
import { PlayerContext } from "../context/PlayerContext";
import { Button, Form, Modal } from "react-bootstrap";
import "../App.css";

const PlayerForm = ({ player }) => {
  const { addPlayer, updatePlayer } = useContext(PlayerContext);
  const [show, setShow] = useState(false);

  const [form, setForm] = useState(
    player
      ? {
          ...player,
          birth_date: player.birth_date ? player.birth_date.slice(0, 10) : "",
        }
      : {
          first_name: "",
          last_name: "",
          nickname: "",
          birth_date: "",
          weight: "",
          photo_url: "",
          position: "Forward",
          achievements: "",
        }
  );

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (player) updatePlayer(player.id, form);
    else addPlayer(form);
    setShow(false);
  };

  return (
    <>
      {/* Add Orange button */}
      <Button
        className="flyers-btn mb-2"
        size="md"
        onClick={() => setShow(true)}
      >
        {player ? "Edit" : "Add Player"}
      </Button>

      <Modal show={show} onHide={() => setShow(false)}>
        <Modal.Header closeButton>
          <Modal.Title>{player ? "Edit Player" : "Add New Player"}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-2">
              <Form.Label>First Name</Form.Label>
              <Form.Control
                name="first_name"
                value={form.first_name}
                onChange={handleChange}
                required
              />
            </Form.Group>

            <Form.Group className="mb-2">
              <Form.Label>Last Name</Form.Label>
              <Form.Control
                name="last_name"
                value={form.last_name}
                onChange={handleChange}
                required
              />
            </Form.Group>

            <Form.Group className="mb-2">
              <Form.Label>Nickname</Form.Label>
              <Form.Control
                name="nickname"
                value={form.nickname}
                onChange={handleChange}
              />
            </Form.Group>

            <Form.Group className="mb-2">
              <Form.Label>Birth Date</Form.Label>
              <Form.Control
                type="date"
                name="birth_date"
                value={form.birth_date}
                onChange={handleChange}
                disabled={!!player}
              />
            </Form.Group>

            <Form.Group className="mb-2">
              <Form.Label>Weight (kg)</Form.Label>
              <Form.Control
                type="number"
                name="weight"
                value={form.weight}
                onChange={handleChange}
              />
            </Form.Group>

            <Form.Group className="mb-2">
              <Form.Label>Photo URL</Form.Label>
              <Form.Control
                name="photo_url"
                value={form.photo_url}
                onChange={handleChange}
              />
            </Form.Group>

            <Form.Group className="mb-2">
              <Form.Label>Position</Form.Label>
              <Form.Select
                name="position"
                value={form.position}
                onChange={handleChange}
              >
                <option value="Center">Center</option>
                <option value="Forward">Forward</option>
                <option value="Defenseman">Defenseman</option>
                <option value="Goalie">Goalie</option>
              </Form.Select>
            </Form.Group>

            <Form.Group className="mb-2">
              <Form.Label>Achievements</Form.Label>
              <Form.Control
                as="textarea"
                rows={2}
                name="achievements"
                value={form.achievements}
                onChange={handleChange}
              />
            </Form.Group>

            <Button className="flyers-btn mt-2" type="submit">
              {player ? "Update" : "Add"}
            </Button>
          </Form>
        </Modal.Body>
      </Modal>
    </>
  );
};

export default PlayerForm;
