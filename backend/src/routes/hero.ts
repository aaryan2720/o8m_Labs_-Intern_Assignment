import express from 'express';
import HeroSlide, { IHeroSlide } from '../models/HeroSlide';
import { validateHeroSlide } from '../validation/heroValidation';
import { asyncHandler } from '../middleware/asyncHandler';

const router = express.Router();

// GET /api/hero - Get all hero slides
router.get('/', asyncHandler(async (req, res) => {
  const slides = await HeroSlide.find({ isActive: true })
    .sort({ displayOrder: 1 })
    .select('-__v');
  
  res.status(200).json({
    success: true,
    data: slides
  });
}));

// GET /api/hero/:id - Get hero slide by ID
router.get('/:id', asyncHandler(async (req, res) => {
  const slide = await HeroSlide.findById(req.params.id).select('-__v');
  
  if (!slide) {
    return res.status(404).json({
      success: false,
      message: 'Hero slide not found'
    });
  }
  
  res.status(200).json({
    success: true,
    data: slide
  });
}));

// POST /api/hero - Create new hero slide
router.post('/', asyncHandler(async (req, res) => {
  const { error, value } = validateHeroSlide(req.body);
  
  if (error) {
    return res.status(400).json({
      success: false,
      message: 'Validation error',
      errors: error.details.map(detail => detail.message)
    });
  }

  // Check if display order already exists and adjust
  const existingSlide = await HeroSlide.findOne({ displayOrder: value.displayOrder });
  if (existingSlide) {
    // Increment display order for existing slides
    await HeroSlide.updateMany(
      { displayOrder: { $gte: value.displayOrder } },
      { $inc: { displayOrder: 1 } }
    );
  }

  const slide = new HeroSlide(value);
  await slide.save();
  
  res.status(201).json({
    success: true,
    data: slide
  });
}));

// PUT /api/hero/:id - Update hero slide
router.put('/:id', asyncHandler(async (req, res) => {
  const { error, value } = validateHeroSlide(req.body);
  
  if (error) {
    return res.status(400).json({
      success: false,
      message: 'Validation error',
      errors: error.details.map(detail => detail.message)
    });
  }

  const slide = await HeroSlide.findByIdAndUpdate(
    req.params.id,
    value,
    { new: true, runValidators: true }
  ).select('-__v');
  
  if (!slide) {
    return res.status(404).json({
      success: false,
      message: 'Hero slide not found'
    });
  }
  
  res.status(200).json({
    success: true,
    data: slide
  });
}));

// DELETE /api/hero/:id - Delete hero slide
router.delete('/:id', asyncHandler(async (req, res) => {
  const slide = await HeroSlide.findById(req.params.id);
  
  if (!slide) {
    return res.status(404).json({
      success: false,
      message: 'Hero slide not found'
    });
  }

  await HeroSlide.findByIdAndDelete(req.params.id);
  
  res.status(200).json({
    success: true,
    message: 'Hero slide deleted successfully'
  });
}));

// PATCH /api/hero/:id/toggle - Toggle active status
router.patch('/:id/toggle', asyncHandler(async (req, res) => {
  const slide = await HeroSlide.findById(req.params.id);
  
  if (!slide) {
    return res.status(404).json({
      success: false,
      message: 'Hero slide not found'
    });
  }

  slide.isActive = !slide.isActive;
  await slide.save();
  
  res.status(200).json({
    success: true,
    data: slide
  });
}));

export default router;