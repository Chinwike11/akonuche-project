const router = require('express').Router();
const Tutor = require('../models/tutor');
const { fail } = require('../helpers');

router.get('/', async (req, res) => {
  try {
    const tutors = await Tutor.find().sort({ tutorNo: 1 });
    res.json({ data: tutors.map(toPage) });
  } catch (error) {
    fail(res, error);
  }
});

router.get('/:id', async (req, res) => {
  try {
    const tutor = await Tutor.findOne({ tutorNo: Number(req.params.id) });
    if (!tutor) return res.status(404).json({ error: 'Tutor not found' });
    res.json({ data: toPage(tutor) });
  } catch (error) {
    fail(res, error);
  }
});

// The React pages call the number "id", and they do not need to know the owner's account.
function toPage(tutor) {
  const { _id, __v, userId, tutorNo, ...rest } = tutor.toObject();
  return { id: tutorNo, ...rest };
}

module.exports = router;
