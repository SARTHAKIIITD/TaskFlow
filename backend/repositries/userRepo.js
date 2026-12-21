const db = require('../config/db');

const insertUser = (
  user,
  callback
) => {
  const sql = `
  INSERT INTO users
  (name, email, password, role, mode)
  VALUES(?,?,?,?,?)`;

  db.query(
    sql,
    [user.name, user.email, user.password, user.role, user.mode],
    (err, result) => {
      callback(err, result);
    }
  );
};

module.exports = {
  insertUser,
};