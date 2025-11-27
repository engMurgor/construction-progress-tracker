const jwt = require('jsonwebtoken');

const generateJWT = (userId, email, role) => {
  const token = jwt.sign(
    {
      id: userId,
      email,
      role,
    },
    process.env.JWT_SECRET || 'your-secret-key',
    {
      expiresIn: '7d',
    }
  );
  return token;
};

module.exports = { generateJWT };
