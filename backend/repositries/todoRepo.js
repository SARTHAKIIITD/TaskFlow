const db = require('../config/db');

// INSERTING ITEM
const insertItem = (todo, callback) => {
  const sql = `
  INSERT INTO todo
  (name, userId)
  VALUES(?,?)
  `;

  db.query(sql,
    [todo.name, todo.userId],
    (err, result) => {
      callback(err, result)
    }
  );
};

// GET LIST
const getTodos = (userId, callback) => {
  const sql = `
  SELECT id, name, status
  FROM todo
  WHERE
  userId = ?`;

  db.query(sql,
    [userId],
    (err, result) => {
      callback(err, result);
    }
  );
};

// DELETE AN ITEM
const removeItem = (itemId, callback) => {
  const sql = `
  DELETE FROM
  todo
  WHERE
  id = ?
  `;

  db.query(sql,
    [itemId],
    (err, result) => {
      callback(err, result);
    }
  );
};

// Mark complete or incomplete
const toggleItem = (itemId, status, callback) => {
  const sql = `
  UPDATE todos
  SET status = ?
  WHERE 
  id = ? 
  `;

  db.query(sql,
    [status,itemId],
    (err, result) => {
      callback(err, result);
    }
  );
};

// CHANGE ITEM NAME
const changeItem = (itemId, newName, callback) => {
  const sql = `
  UPDATE todo
  SET name = ?
  WHERE id = ? 
  `;

  db.query(sql,
    [newName, itemId],
    (err, result) => {
      callback(err, result);
    }
  );
};

module.exports = {
  insertItem,
  getTodos,
  removeItem,
  toggleItem,
  changeItem
};