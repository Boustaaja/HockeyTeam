// Model contains all database logic.
// It handles querying, inserting, updating and deleting data from the database.
// Controllers call these methods when data is needed.

const db = require("../config/db");

class Player {
  static getAll() {
    const sql = "SELECT * FROM players;";
    return db.execute(sql);
  }

  static getById(id) {
    const sql = "SELECT * FROM players WHERE id = ?";
    // Pass id in an array so it will be bound safely to the placeholder.
    // This prevents SQL injection by treating the input as data, not executable SQL.
    return db.execute(sql, [id]);
  }

  static async create(data) {
    const {
      first_name,
      last_name,
      nickname,
      birth_date,
      weight,
      photo_url,
      position,
      achievements,
    } = data;

    // ? acts as a placeholder in the SQL query.
    // Values are inserted later via the array.
    const sql = `
      INSERT INTO players 
      (first_name, last_name, nickname, birth_date, weight, photo_url, position, achievements) 
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `;

    return db.execute(sql, [
      first_name,
      last_name,
      nickname,
      birth_date,
      weight,
      photo_url,
      position,
      achievements,
    ]);
  }

  static update(id, data) {
    const {
      first_name,
      last_name,
      nickname,
      birth_date,
      weight,
      photo_url,
      position,
      achievements,
    } = data;

    const sql = `
      UPDATE players 
      SET first_name=?, last_name=?, nickname=?, birth_date=?, weight=?, photo_url=?, position=?, achievements=? 
      WHERE id=?
    `;

    return db.execute(sql, [
      first_name,
      last_name,
      nickname,
      birth_date,
      weight,
      photo_url,
      position,
      achievements,
      id,
    ]);
  }

  static delete(id) {
    const sql = "DELETE FROM players WHERE id = ?";
    return db.execute(sql, [id]);
  }
}
// Makes the Player class available to other files
module.exports = Player;
