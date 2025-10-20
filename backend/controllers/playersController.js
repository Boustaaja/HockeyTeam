// Controller handles incoming HTTP requests,
// communicates with the model to fetch or modify data,
// and sends the appropriate HTTP response back to the client (browser).

const Player = require("../models/Player");

// GET all players
exports.getAllPlayers = async (req, res) => {
  try {
    const [players] = await Player.getAll();
    res.json(players);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET player by ID
exports.getPlayerById = async (req, res) => {
  try {
    const [player] = await Player.getById(req.params.id);
    res.json(player[0] || null);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// POST new player
exports.createPlayer = async (req, res) => {
  try {
    await Player.create(req.body);
    res.status(201).json({ message: "Player created" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// PUT update player
exports.updatePlayer = async (req, res) => {
  try {
    await Player.update(req.params.id, req.body);
    res.json({ message: "Player updated" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// DELETE player
exports.deletePlayer = async (req, res) => {
  try {
    await Player.delete(req.params.id);
    res.json({ message: "Player deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
