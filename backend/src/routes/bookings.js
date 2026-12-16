const router = require('express').Router();
const Booking = require('../models/booking');
const Tutor = require('../models/tutor');
const { fail, requireLogin } = require('../helpers');

// CREATE: ask a tutor for a lesson
router.post('/', requireLogin('learner', 'parent', 'organisation'), async (req, res) => {
  try {
    const { tutorId, when, mode } = req.body || {};
    const tutor = await Tutor.findOne({ tutorNo: Number(tutorId) });
    if (!tutor) return res.status(404).json({ error: 'Tutor not found' });
    if (!tutor.slots.includes(when) || !tutor.m.includes(mode)) {
      return res.status(400).json({ error: 'That time or teaching mode is not offered.' });
    }
    const booking = await Booking.create({
      bookedBy: req.user._id,
      studentName: req.user.name,
      tutorNo: tutor.tutorNo,
      tutorName: tutor.n,
      subject: tutor.s[0],
      when,
      mode,
      fee: tutor.p, // the price comes from OUR database, never from the browser
    });
    res.status(201).json({ data: booking });
  } catch (error) {
    fail(res, error);
  }
});

// READ: each person sees only their own bookings. The admin sees all.
router.get('/', requireLogin(), async (req, res) => {
  try {
    let filter = { bookedBy: req.user._id };
    if (req.user.role === 'admin') filter = {};
    if (req.user.role === 'tutor') {
      const profile = await Tutor.findOne({ userId: req.user._id });
      filter = { tutorNo: profile ? profile.tutorNo : -1 };
    }
    res.json({ data: await Booking.find(filter).sort({ _id: -1 }) });
  } catch (error) {
    fail(res, error);
  }
});

// UPDATE: tutor accepts or declines; the person who booked (or the admin) cancels
router.patch('/:id', requireLogin(), async (req, res) => {
  try {
    const { status } = req.body || {};
    const booking = await Booking.findById(req.params.id);
    if (!booking) return res.status(404).json({ error: 'Booking not found' });

    let allowed = false;
    if (['Accepted', 'Declined'].includes(status) && req.user.role === 'tutor') {
      const profile = await Tutor.findOne({ userId: req.user._id });
      allowed = profile && profile.tutorNo === booking.tutorNo && booking.status === 'Pending';
    }
    if (status === 'Cancelled') {
      const mine = String(booking.bookedBy) === String(req.user._id) || req.user.role === 'admin';
      allowed = mine && ['Pending', 'Accepted'].includes(booking.status);
    }
    if (!allowed) return res.status(403).json({ error: 'You are not allowed to make that change.' });

    booking.status = status;
    await booking.save();
    res.json({ data: booking });
  } catch (error) {
    fail(res, error);
  }
});

module.exports = router;
