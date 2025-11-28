require('dotenv').config();
const mongoose = require('mongoose');

const connectDB = async () => {
  const uri = process.env.MONGO_URI;
  if (!uri) throw new Error('MONGO_URI não definido no .env');
  await mongoose.connect(uri);
  console.log('MongoDB conectado');
};

module.exports = connectDB;
