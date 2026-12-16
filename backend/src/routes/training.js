const router = require('express').Router();
const Training = require('../models/training');
const { fail, requireLogin } = require('../helpers');

router.use(requireLogin('organisation'));

router.get('/', async (req, res) => {
  try {
    res.json({ data: await Training.find({ org: req.user._id }) });
  } catch (error) {
    fail(res, error);
  }
});

router.post('/', async (req, res) => {
  try {
    const { topic, size, mode, date } = req.body || {};
    const request = await Training.create({ topic, size, mode, date, org: req.user._id });
    res.status(201).json({ data: request });
  } catch (error) {
    fail(res, error);
  }
});

module.exports = router;
