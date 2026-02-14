import express from 'express';
import Contact from '../models/Contact.js';

const router = express.Router();

// GET /api/contact — Get all feedback / contact messages
router.get('/', async (req, res, next) => {
  try {
    const messages = await Contact.find().sort({ createdAt: -1 });
    res.json(messages);
  } catch (error) {
    next(error);
  }
});

// POST /api/contact — Submit feedback
router.post('/', async (req, res, next) => {
  try {
    const contact = await Contact.create(req.body);
    res.status(201).json(contact);
  } catch (error) {
    next(error);
  }
});

// PATCH /api/contact/:id — Update feedback status
router.patch('/:id', async (req, res, next) => {
  try {
    const contact = await Contact.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!contact) return res.status(404).json({ error: 'Message not found' });
    res.json(contact);
  } catch (error) {
    next(error);
  }
});

// DELETE /api/contact/:id — Delete a message
router.delete('/:id', async (req, res, next) => {
  try {
    const contact = await Contact.findByIdAndDelete(req.params.id);
    if (!contact) return res.status(404).json({ error: 'Message not found' });
    res.json({ message: 'Message deleted' });
  } catch (error) {
    next(error);
  }
});

export default router;
