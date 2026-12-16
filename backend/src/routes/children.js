const router = require('express').Router();
const Child = require('../models/child');
const { fail, requireLogin } = require('../helpers');

// The five routes from your slides (list, add, get one, replace, delete), with one extra rule:
// every search includes "parent: req.user._id", so a parent can never touch another family's child.
router.use(requireLogin('parent'));

router.get('/', async (req, res) => {
  try {
    res.json({ data: await Child.find({ parent: req.user._id }) });
  } catch (error) {
    fail(res, error);
  }
});

router.post('/', async (req, res) => {
  try {
    const { n, lv, need } = req.body || {};
    const child = await Child.create({ n, lv, need, parent: req.user._id });
    res.status(201).json({ data: child });
  } catch (error) {
    fail(res, error);
  }
});

router.get('/:id', async (req, res) => {
  try {
    const child = await Child.findOne({ _id: req.params.id, parent: req.user._id });
    if (!child) return res.status(404).json({ error: 'Child not found' });
    res.json({ data: child });
  } catch (error) {
    fail(res, error);
  }
});

router.put('/:id', async (req, res) => {
  try {
    const { n, lv, need } = req.body || {};
    const result = await Child.replaceOne(
      { _id: req.params.id, parent: req.user._id },
      { n, lv, need, parent: req.user._id },
      { runValidators: true } // PUT must still have a name and a level
    );
    res.json({ updatedCount: result.modifiedCount });
  } catch (error) {
    fail(res, error);
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const result = await Child.deleteOne({ _id: req.params.id, parent: req.user._id });
    res.json({ deletedCount: result.deletedCount });
  } catch (error) {
    fail(res, error);
  }
});

module.exports = router;
