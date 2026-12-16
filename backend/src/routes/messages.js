const router = require('express').Router();
const Message = require('../models/message');
const { fail, requireLogin } = require('../helpers');

// Anyone may send a message (no login needed).
router.post('/', async (req, res) => {
  try {
    const { name, email, role, topic, message } = req.body || {};
    await Message.create({ name, email, role, topic, message });
    res.status(201).json({ ok: true });
  } catch (error) {
    fail(res, error);
  }
});

// Only the admin may read them.
router.get('/', requireLogin('admin'), async (req, res) => {
  try {
    res.json({ data: await Message.find().sort({ _id: -1 }) });
  } catch (error) {
    fail(res, error);
  }
});

router.patch('/:id', requireLogin('admin'), async (req, res) => {
  try {
    const message = await Message.findById(req.params.id);
    if (!message) return res.status(404).json({ error: 'Message not found' });
    message.st = 'Resolved';
    await message.save();
    res.json({ data: message });
  } catch (error) {
    fail(res, error);
  }
});

module.exports = router;
