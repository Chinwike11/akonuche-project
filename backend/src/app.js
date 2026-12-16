const dotenv = require('dotenv');
dotenv.config(); // load .env

const express = require('express');
const mongoose = require('mongoose');

const PORT = process.env.PORT || 3005;
const { CONNECTION_STRING, JWT_SECRET } = process.env;

const app = express();
app.use(express.json()); // fills req.body

app.get('/api/health', (req, res) => res.json({ ok: true, message: 'Akonuche back end is running' }));
app.use('/api/auth', require('./routes/auth'));
app.use('/api/tutors', require('./routes/tutors'));
app.use('/api/bookings', require('./routes/bookings'));
app.use('/api/children', require('./routes/children'));
app.use('/api/training', require('./routes/training'));
app.use('/api/messages', require('./routes/messages'));
app.use('/api/admin', require('./routes/admin'));

// Connect first, then start listening.
const start = async () => {
  try {
    if (!CONNECTION_STRING || !JWT_SECRET) throw new Error('Add CONNECTION_STRING and JWT_SECRET to backend/.env');
    await mongoose.connect(CONNECTION_STRING);
    console.log('Connected to MongoDB');
    app.listen(PORT, () => console.log('App listening on port ' + PORT));
  } catch (error) {
    console.log(error.message);
    process.exit(1);
  }
};

start();
