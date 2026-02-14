import express from 'express';
import Admin from '../models/Admin.js';
import adminAuth, { generateToken } from '../middleware/adminAuth.js';

const router = express.Router();

// POST /api/admin/login — Admin login
router.post('/login', async (req, res, next) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ error: 'Username and password are required' });
    }

    // Find admin by username or email
    const admin = await Admin.findOne({
      $or: [{ username }, { email: username }],
    });

    if (!admin) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const isMatch = await admin.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const token = generateToken(admin._id);

    res.json({
      token,
      admin: {
        id: admin._id,
        username: admin.username,
        email: admin.email,
      },
    });
  } catch (error) {
    next(error);
  }
});

// GET /api/admin/me — Get current admin info (protected)
router.get('/me', adminAuth, async (req, res) => {
  res.json({ admin: req.admin });
});

// POST /api/admin/register — Register new admin (protected — only existing admins can create new ones)
router.post('/register', adminAuth, async (req, res, next) => {
  try {
    const { username, email, password } = req.body;
    const admin = await Admin.create({ username, email, password });
    res.status(201).json({
      admin: {
        id: admin._id,
        username: admin.username,
        email: admin.email,
      },
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ error: 'Username or email already exists' });
    }
    next(error);
  }
});

export default router;
