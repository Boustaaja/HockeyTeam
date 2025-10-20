import React, { createContext, useState, useEffect } from "react";
import axios from "axios";

export const PlayerContext = createContext();

export const PlayerProvider = ({ children }) => {
  const [players, setPlayers] = useState([]);

  const fetchPlayers = async () => {
    try {
      const res = await axios.get("http://localhost:3001/api/players");
      setPlayers(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const addPlayer = async (player) => {
    await axios.post("http://localhost:3001/api/players", player);
    fetchPlayers();
  };

  const updatePlayer = async (id, player) => {
    await axios.put(`http://localhost:3001/api/players/${id}`, player);
    fetchPlayers();
  };

  const deletePlayer = async (id) => {
    await axios.delete(`http://localhost:3001/api/players/${id}`);
    fetchPlayers();
  };

  useEffect(() => {
    fetchPlayers();
  }, []);

  return (
    <PlayerContext.Provider
      value={{ players, addPlayer, updatePlayer, deletePlayer }}
    >
      {children}
    </PlayerContext.Provider>
  );
};
