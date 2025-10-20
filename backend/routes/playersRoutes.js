// Routes define the application's URL paths and map them to controller functions.
// Each route listens for a specific HTTP method (GET, POST, PUT, DELETE).

const express = require("express");
const router = express.Router();
const playersController = require("../controllers/playersController");

// GET all players
router.get("/", playersController.getAllPlayers);

// GET single player by ID
router.get("/:id", playersController.getPlayerById);

// POST new player
router.post("/", playersController.createPlayer);

// PUT update player
router.put("/:id", playersController.updatePlayer);

// DELETE player
router.delete("/:id", playersController.deletePlayer);

module.exports = router;
