import express from 'express';
import MenuItem from '../models/MenuItem.js';
import adminAuth from '../middleware/adminAuth.js';
import upload from '../middleware/upload.js';

const router = express.Router();

// GET /api/menu — Get all menu items (public)
router.get('/', async (req, res, next) => {
  try {
    const { category } = req.query;
    const filter = { isAvailable: true };
    if (category && category !== 'All') {
      filter.category = category;
    }
    const items = await MenuItem.find(filter).sort({ category: 1, name: 1 });
    res.json(items);
  } catch (error) {
    next(error);
  }
});

// GET /api/menu/all — Get ALL items including unavailable (admin)
router.get('/all', adminAuth, async (req, res, next) => {
  try {
    const items = await MenuItem.find().sort({ category: 1, name: 1 });
    res.json(items);
  } catch (error) {
    next(error);
  }
});

// GET /api/menu/:id — Get single menu item (public)
router.get('/:id', async (req, res, next) => {
  try {
    const item = await MenuItem.findById(req.params.id);
    if (!item) return res.status(404).json({ error: 'Menu item not found' });
    res.json(item);
  } catch (error) {
    next(error);
  }
});

// POST /api/menu — Create a menu item (admin, with image upload)
router.post('/', adminAuth, upload.single('image'), async (req, res, next) => {
  try {
    const itemData = { ...req.body };
    // If an image file was uploaded, set the image path
    if (req.file) {
      itemData.image = `/uploads/${req.file.filename}`;
    }
    // Parse price as number if it's a string (from multipart form)
    if (typeof itemData.price === 'string') {
      itemData.price = parseFloat(itemData.price);
    }
    if (typeof itemData.rating === 'string') {
      itemData.rating = parseFloat(itemData.rating);
    }
    const item = await MenuItem.create(itemData);
    res.status(201).json(item);
  } catch (error) {
    next(error);
  }
});

// PUT /api/menu/:id — Update a menu item (admin, with optional image upload)
router.put('/:id', adminAuth, upload.single('image'), async (req, res, next) => {
  try {
    const updateData = { ...req.body };
    if (req.file) {
      updateData.image = `/uploads/${req.file.filename}`;
    }
    if (typeof updateData.price === 'string') {
      updateData.price = parseFloat(updateData.price);
    }
    if (typeof updateData.rating === 'string') {
      updateData.rating = parseFloat(updateData.rating);
    }
    // Handle isAvailable as boolean from form data
    if (typeof updateData.isAvailable === 'string') {
      updateData.isAvailable = updateData.isAvailable === 'true';
    }
    const item = await MenuItem.findByIdAndUpdate(req.params.id, updateData, {
      new: true,
      runValidators: true,
    });
    if (!item) return res.status(404).json({ error: 'Menu item not found' });
    res.json(item);
  } catch (error) {
    next(error);
  }
});

// DELETE /api/menu/:id — Delete a menu item (admin)
router.delete('/:id', adminAuth, async (req, res, next) => {
  try {
    const item = await MenuItem.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ error: 'Menu item not found' });
    res.json({ message: 'Menu item deleted' });
  } catch (error) {
    next(error);
  }
});

export default router;
