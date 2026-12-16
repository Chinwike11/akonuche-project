const router = require('express').Router();
const User = require('../models/user');
const { fail, requireLogin } = require('../helpers');

router.use(requireLogin('admin')); // every route in this file is admin only

router.get('/users', async (req, res) => {
  try {
    // "-passwordHash" means: send everything except the scrambled password
    res.json({ data: await User.find().select('-passwordHash') });
  } catch (error) {
    fail(res, error);
  }
});

// Suspend or reactivate an account, approve or reject a tutor
router.patch('/users/:id', async (req, res) => {
  try {
    const { status, verification } = req.body || {};
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ error: 'User not found' });
    if (user.role === 'admin') return res.status(403).json({ error: 'Admin accounts cannot be changed here.' });
    if (status) user.status = status;
    if (verification && user.role === 'tutor') user.verification = verification;
    await user.save();
    res.json({ ok: true });
  } catch (error) {
    fail(res, error);
  }
});

module.exports = router;
