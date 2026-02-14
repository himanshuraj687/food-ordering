import express from 'express';
import Event from '../models/Event.js';

const router = express.Router();

// GET /api/events — Get all event bookings
router.get('/', async (req, res, next) => {
  try {
    const events = await Event.find().sort({ createdAt: -1 });
    res.json(events);
  } catch (error) {
    next(error);
  }
});

// GET /api/events/:id — Get a single event
router.get('/:id', async (req, res, next) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) return res.status(404).json({ error: 'Event booking not found' });
    res.json(event);
  } catch (error) {
    next(error);
  }
});

// POST /api/events — Book a new event
router.post('/', async (req, res, next) => {
  try {
    const event = await Event.create(req.body);
    res.status(201).json(event);
  } catch (error) {
    next(error);
  }
});

// PATCH /api/events/:id — Update event status
router.patch('/:id', async (req, res, next) => {
  try {
    const event = await Event.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!event) return res.status(404).json({ error: 'Event booking not found' });
    res.json(event);
  } catch (error) {
    next(error);
  }
});

// DELETE /api/events/:id — Cancel / delete event booking
router.delete('/:id', async (req, res, next) => {
  try {
    const event = await Event.findByIdAndDelete(req.params.id);
    if (!event) return res.status(404).json({ error: 'Event booking not found' });
    res.json({ message: 'Event booking deleted' });
  } catch (error) {
    next(error);
  }
});

export default router;
