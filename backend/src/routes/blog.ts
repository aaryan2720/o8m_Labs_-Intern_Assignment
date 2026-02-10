import express from 'express';
import Blog, { IBlog } from '../models/Blog';
import { validateBlog } from '../validation/blogValidation';
import { asyncHandler } from '../middleware/asyncHandler';

const router = express.Router();

// GET /api/blogs - Get all blogs with pagination and filtering
router.get('/', asyncHandler(async (req, res) => {
  const page = parseInt(req.query.page as string) || 1;
  const limit = parseInt(req.query.limit as string) || 10;
  const status = req.query.status as string;
  const tag = req.query.tag as string;
  const search = req.query.search as string;

  const skip = (page - 1) * limit;
  
  // Build query
  const query: any = {};
  
  if (status) {
    query.status = status;
  }
  
  if (tag) {
    query.tags = { $in: [tag] };
  }
  
  if (search) {
    query.$or = [
      { title: { $regex: search, $options: 'i' } },
      { excerpt: { $regex: search, $options: 'i' } },
      { content: { $regex: search, $options: 'i' } }
    ];
  }

  const [blogs, totalCount] = await Promise.all([
    Blog.find(query)
      .select('-content -__v')
      .sort({ publishedAt: -1, createdAt: -1 })
      .skip(skip)
      .limit(limit),
    Blog.countDocuments(query)
  ]);

  const totalPages = Math.ceil(totalCount / limit);

  res.status(200).json({
    success: true,
    data: {
      blogs,
      pagination: {
        currentPage: page,
        totalPages,
        totalCount,
        hasNext: page < totalPages,
        hasPrev: page > 1
      }
    }
  });
}));

// GET /api/blogs/:slug - Get blog by slug
router.get('/:slug', asyncHandler(async (req, res) => {
  const blog = await Blog.findOne({ 
    slug: req.params.slug,
    status: 'published' 
  }).select('-__v');
  
  if (!blog) {
    return res.status(404).json({
      success: false,
      message: 'Blog post not found'
    });
  }
  
  res.status(200).json({
    success: true,
    data: blog
  });
}));

// GET /api/blogs/admin/:id - Get blog by ID (for admin)
router.get('/admin/:id', asyncHandler(async (req, res) => {
  const blog = await Blog.findById(req.params.id).select('-__v');
  
  if (!blog) {
    return res.status(404).json({
      success: false,
      message: 'Blog post not found'
    });
  }
  
  res.status(200).json({
    success: true,
    data: blog
  });
}));

// POST /api/blogs - Create new blog
router.post('/', asyncHandler(async (req, res) => {
  const { error, value } = validateBlog(req.body);
  
  if (error) {
    return res.status(400).json({
      success: false,
      message: 'Validation error',
      errors: error.details.map(detail => detail.message)
    });
  }

  // Check if slug already exists
  const existingBlog = await Blog.findOne({ slug: value.slug });
  if (existingBlog) {
    return res.status(400).json({
      success: false,
      message: 'A blog with this slug already exists'
    });
  }

  const blog = new Blog(value);
  await blog.save();
  
  res.status(201).json({
    success: true,
    data: blog
  });
}));

// PUT /api/blogs/:id - Update blog
router.put('/:id', asyncHandler(async (req, res) => {
  const { error, value } = validateBlog(req.body);
  
  if (error) {
    return res.status(400).json({
      success: false,
      message: 'Validation error',
      errors: error.details.map(detail => detail.message)
    });
  }

  // Check if slug already exists (excluding current blog)
  if (value.slug) {
    const existingBlog = await Blog.findOne({ 
      slug: value.slug,
      _id: { $ne: req.params.id }
    });
    
    if (existingBlog) {
      return res.status(400).json({
        success: false,
        message: 'A blog with this slug already exists'
      });
    }
  }

  const blog = await Blog.findByIdAndUpdate(
    req.params.id,
    value,
    { new: true, runValidators: true }
  ).select('-__v');
  
  if (!blog) {
    return res.status(404).json({
      success: false,
      message: 'Blog post not found'
    });
  }
  
  res.status(200).json({
    success: true,
    data: blog
  });
}));

// DELETE /api/blogs/:id - Delete blog
router.delete('/:id', asyncHandler(async (req, res) => {
  const blog = await Blog.findById(req.params.id);
  
  if (!blog) {
    return res.status(404).json({
      success: false,
      message: 'Blog post not found'
    });
  }

  await Blog.findByIdAndDelete(req.params.id);
  
  res.status(200).json({
    success: true,
    message: 'Blog post deleted successfully'
  });
}));

// PATCH /api/blogs/:id/publish - Toggle blog publish status
router.patch('/:id/publish', asyncHandler(async (req, res) => {
  const blog = await Blog.findById(req.params.id);
  
  if (!blog) {
    return res.status(404).json({
      success: false,
      message: 'Blog post not found'
    });
  }

  blog.status = blog.status === 'published' ? 'draft' : 'published';
  
  if (blog.status === 'published' && !blog.publishedAt) {
    blog.publishedAt = new Date();
  }
  
  await blog.save();
  
  res.status(200).json({
    success: true,
    data: blog
  });
}));

// GET /api/blogs/tags/all - Get all unique tags
router.get('/tags/all', asyncHandler(async (req, res) => {
  const tags = await Blog.distinct('tags', { status: 'published' });
  
  res.status(200).json({
    success: true,
    data: tags.sort()
  });
}));

export default router;