const jwt = require('jsonwebtoken');

const deny = (res, status, message) =>
  res.status(status).json({ success: false, message, data: null });

// 401: we do not know who you are (missing / bad / expired token)
function verifyToken(req, res, next) {
  const header = req.headers.authorization || '';
  const [scheme, token] = header.split(' ');
  if (scheme !== 'Bearer' || !token) {
    return deny(res, 401, 'Authentication required: send Authorization: Bearer <token>');
  }
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.user = { id: payload.id, role: payload.role };
    next();
  } catch (err) {
    return deny(res, 401, 'Invalid or expired token');
  }
}

// 403: we know who you are, but you are not allowed. Use AFTER verifyToken.
const requireRole = (...roles) => (req, res, next) => {
  if (!req.user || !roles.includes(req.user.role)) {
    return deny(res, 403, 'You do not have permission to do this');
  }
  next();
};

module.exports = { verifyToken, requireRole };
