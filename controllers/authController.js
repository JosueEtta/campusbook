const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const send = (res, status, message, data = null) =>
  res.status(status).json({ success: status < 400, message, data });

// POST /api/auth/register
exports.register = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return send(res, 400, 'name, email and password are required');
    }
    if (await User.findOne({ email: email.toLowerCase() })) {
      return send(res, 409, 'Email is already registered');
    }
    const hashed = await bcrypt.hash(password, 10);
    // role is never taken from the request body: everyone registers as "user"
    const user = await User.create({ name, email, password: hashed });
    send(res, 201, 'Registered successfully', {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
    });
  } catch (err) {
    if (err.code === 11000) return send(res, 409, 'Email is already registered');
    if (err.name === 'ValidationError') return send(res, 400, err.message);
    console.error(err);
    send(res, 500, 'Server error');
  }
};

// POST /api/auth/login
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return send(res, 400, 'email and password are required');

    const user = await User.findOne({ email: email.toLowerCase() }).select('+password');
    const valid = user && (await bcrypt.compare(password, user.password));
    // Same message for wrong email and wrong password: do not reveal which one
    if (!valid) return send(res, 401, 'Invalid email or password');

    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, {
      expiresIn: '1h',
    });
    send(res, 200, 'Login successful', {
      token,
      user: { id: user._id, name: user.name, email: user.email, role: user.role },
    });
  } catch (err) {
    console.error(err);
    send(res, 500, 'Server error');
  }
};
