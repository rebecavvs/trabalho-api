const User = require('../models/user.model');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET || 'devsecret', { expiresIn: '7d' });
};

module.exports = {
  async register(req, res, next) {
    try {
      const { name, email, password } = req.body;
      const exists = await User.findOne({ email });
      if (exists) return res.status(409).json({ message: 'Email já cadastrado' });

      const hash = await bcrypt.hash(password, 10);
      const user = await User.create({ name, email, password: hash });

      return res.status(201).json({
        id: user._id,
        name: user.name,
        email: user.email,
        token: generateToken(user._id)
      });
    } catch (err) {
      next(err);
    }
  },

  async login(req, res, next) {
    try {
      const { email, password } = req.body;
      const user = await User.findOne({ email });
      if (!user) return res.status(401).json({ message: 'Credenciais inválidas' });

      const match = await bcrypt.compare(password, user.password);
      if (!match) return res.status(401).json({ message: 'Credenciais inválidas' });

      return res.json({
        id: user._id,
        name: user.name,
        email: user.email,
        token: generateToken(user._id)
      });
    } catch (err) {
      next(err);
    }
  }
};
