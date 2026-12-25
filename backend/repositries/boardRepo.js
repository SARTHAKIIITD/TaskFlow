const db = require('../config/db');

// Send whole board
const getAllItems = (
  userId, callback
) => {
  const sql = `
  SELECT id, name, status, priority FROM
  kanban
  WHERE
  userId = ?
  `;

  db.query(
    sql,
    [userId],
    (err, result) => {
      callback(err, result);
    }
  );
};

// Add item
const insertItem = (board,callback) => {
  const sql = `
  INSERT INTO kanban
  (name, userId, priority) VALUES
  (?, ?, ?)
  `;

  db.query(
    sql,
    [board.name, board.userId, board.priority],
    (err, result) => {
      callback(err, result);
    }
  );
};

// Remove item
const remvItem = (
  id,
  callback
) => {
  const sql = `
  DELETE FROM kanban
  WHERE
  id = ?
  `;

  db.query(
    sql,
    [id],
    (err, result) => {
      callback(err, result);
    }
  );
};


const changeStatus = (id, newStatus, callback) => {
  const sql = `
  UPDATE kanban
  SET status = ?
  WHERE id = ?
  `;

  db.query(
    sql,
    [newStatus, id],
    (err, result) => {
      callback(err, result);
    }
  );
};
module.exports = {
  getAllItems,
  insertItem,
  remvItem,
  changeStatus,
};