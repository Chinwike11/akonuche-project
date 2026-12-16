const jwt = require('jsonwebtoken');
const User = require('./models/user');

// One place that turns an error into the right status code (400 = your mistake, 500 = ours).
function fail(res, error) {
  if (error.name === 'ValidationError' || error.name === 'CastError') {
    return res.status(400).json({ error: error.message });
  }
  console.error(error);
  res.status(500).json({ error: 'Something went wrong' });
}

// The security guard. Put it in front of a route and only allowed people get through.
// requireLogin()          -> anyone who is logged in
// requireLogin('admin')   -> admins only
function requireLogin(...roles) {
  return async (req, res, next) => {
    let data;
    try {
      const token = (req.headers.authorization || '').replace('Bearer ', '');
      data = jwt.verify(token, process.env.JWT_SECRET); // is this wristband real?
    } catch {
      return res.status(401).json({ error: 'Please log in again.' });
    }
    try {
      const user = await User.findById(data.id);
      if (!user || user.status !== 'Active') return res.status(401).json({ error: 'This account cannot be used.' });
      if (roles.length && !roles.includes(user.role)) return res.status(403).json({ error: 'You are not allowed to do that.' });
      req.user = user; // remember who is asking
      next(); // open the door
    } catch (error) {
      fail(res, error);
    }
  };
}

module.exports = { fail, requireLogin };
