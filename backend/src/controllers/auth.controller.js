const User = require('../models/User');
const jwt = require('jsonwebtoken');
const { success, error } = require('../utils/response');
const { generateJWT } = require('../utils/generateJWT');

exports.register = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    // Check if user already exists
    let user = await User.findOne({ email });
    if (user) {
      return res.status(400).json(error('User already exists'));
    }

    user = new User({ name, email, password, role });
    await user.save();

    const token = generateJWT(user._id, user.email, user.role);
    res.status(201).json(
      success('User registered successfully', {
        token,
        user: { id: user._id, name: user.name, email: user.email, role: user.role },
      })
    );
  } catch (err) {
    res.status(500).json(error(err.message));
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json(error('Invalid credentials'));
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(400).json(error('Invalid credentials'));
    }

    const token = generateJWT(user._id, user.email, user.role);
    res.json(
      success('Login successful', {
        token,
        user: { id: user._id, name: user.name, email: user.email, role: user.role },
      })
    );
  } catch (err) {
    res.status(500).json(error(err.message));
  }
};

exports.getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password');
    res.json(success('Profile retrieved', user));
  } catch (err) {
    res.status(500).json(error(err.message));
  }
};
