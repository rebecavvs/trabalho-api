const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

require('dotenv').config();

const routes = require('./routes');

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/v1', routes);

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('📦 MongoDB conectado!'))
  .catch(err => console.error('Erro ao conectar ao MongoDB:', err));

module.exports = app;
