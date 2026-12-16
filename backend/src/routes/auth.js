const router = require('express').Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/user');
const { fail, requireLogin } = require('../helpers');

const TYPES = { learner: 'Student', parent: 'Parent or guardian', tutor: 'Tutor', organisation: 'Organisation', admin: 'Administrator' };

// What we send to the browser. Notice: no password, not even the scrambled one.
const publicUser = (u) => ({ name: u.name, email: u.email, role: u.role, type: TYPES[u.role] });
const makeToken = (u) => jwt.sign({ id: u._id }, process.env.JWT_SECRET, { expiresIn: '7d' });

router.post('/register', async (req, res) => {
  try {
    const { name, email, password, role } = req.body || {};
    if (!name || !email || !password || String(password).length < 8) {
      return res.status(400).json({ error: 'Name, email and a password of at least 8 characters are required.' });
    }
    // Nobody is allowed to make themselves an admin.
    if (!['learner', 'parent', 'tutor', 'organisation'].includes(role)) {
      return res.status(400).json({ error: 'Unknown account type.' });
    }
    const user = await User.create({
      name,
      email: String(email),
      role,
      passwordHash: await bcrypt.hash(String(password), 10),
      verification: role === 'tutor' ? 'Pending' : undefined,
    });
    res.status(201).json({ user: publicUser(user), token: makeToken(user) });
  } catch (error) {
    if (error.code === 11000) return res.status(409).json({ error: 'An account with this email already exists.' });
    fail(res, error);
  }
});

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body || {};
    const user = await User.findOne({ email: String(email || '').trim().toLowerCase() });
    const ok = user && (await bcrypt.compare(String(password || ''), user.passwordHash));
    if (!ok) return res.status(401).json({ error: 'Wrong email or password.' });
    if (user.status !== 'Active') return res.status(403).json({ error: 'This account is suspended.' });
    res.json({ user: publicUser(user), token: makeToken(user) });
  } catch (error) {
    fail(res, error);
  }
});

router.get('/me', requireLogin(), (req, res) => res.json({ user: publicUser(req.user) }));

module.exports = router;
