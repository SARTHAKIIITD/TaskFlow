const path = require('path');
const frontendPages = path.join(__dirname, '../../frontend/pages');

const login = (req, res) => {
  res.status(400).sendFile(path.join(frontendPages, '../index.html'));
};

const signup = (req, res) => {
  res.status(400).sendFile(path.join(frontendPages, './signup.html'));
};

const dashboard = (req, res) => {
  res.status(400).sendFile(path.join(frontendPages, './dashboard.html'));
};

const error404 = (req, res) => {
  res.status(400).sendFile(path.join(frontendPages, './error-404.html'));
};

module.exports = {
  login,
  signup,
  dashboard,
  error404,
};