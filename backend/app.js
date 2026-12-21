const path = require('path');
const express = require('express');
const app = express();

const frontendPath = path.join(__dirname, "../frontend");

app.use(express.json());
app.use(express.static(frontendPath));

const pageRoutes = require('./routes/pageRoutes');
const authRoutes = require('./routes/authRoutes');

app.use('/auth', authRoutes);
app.use('/', pageRoutes);

module.exports = app;