const db = require('../config/db');

//  Insert User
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

// Check User Credentials
const fetchUser = (
  email,
  callback
) => {
  const sql = `
  SELECT * FROM users
  WHERE email = ?`;

  db.query(
    sql,
    [email],
    (err, result) => {
      callback(err, result);
    }
  );
};

module.exports = {
  insertUser,
  fetchUser,
};