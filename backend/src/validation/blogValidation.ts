import Joi from 'joi';
import slugify from 'slugify';

export const validateBlog = (data: any) => {
  const schema = Joi.object({
    title: Joi.string()
      .trim()
      .max(200)
      .required()
      .messages({
        'string.empty': 'Title is required',
        'string.max': 'Title cannot exceed 200 characters'
      }),
    
    slug: Joi.string()
      .trim()
      .lowercase()
      .pattern(/^[a-z0-9-]+$/)
      .optional()
      .messages({
        'string.pattern.base': 'Slug can only contain lowercase letters, numbers, and hyphens'
      }),
    
    content: Joi.string()
      .required()
      .messages({
        'string.empty': 'Content is required'
      }),
    
    excerpt: Joi.string()
      .trim()
      .max(300)
      .optional()
      .allow('')
      .messages({
        'string.max': 'Excerpt cannot exceed 300 characters'
      }),
    
    featuredImage: Joi.string()
      .trim()
      .uri()
      .optional()
      .allow('')
      .messages({
        'string.uri': 'Featured image must be a valid URL'
      }),
    
    metaTitle: Joi.string()
      .trim()
      .max(60)
      .optional()
      .allow('')
      .messages({
        'string.max': 'Meta title should not exceed 60 characters for SEO best practices'
      }),
    
    metaDescription: Joi.string()
      .trim()
      .max(160)
      .optional()
      .allow('')
      .messages({
        'string.max': 'Meta description should not exceed 160 characters for SEO best practices'
      }),
    
    status: Joi.string()
      .valid('draft', 'published')
      .default('draft')
      .messages({
        'any.only': 'Status must be either "draft" or "published"'
      }),
    
    author: Joi.string()
      .trim()
      .required()
      .messages({
        'string.empty': 'Author is required'
      }),
    
    tags: Joi.array()
      .items(Joi.string().trim().lowercase())
      .optional()
      .default([]),
    
    readingTime: Joi.number()
      .integer()
      .min(0)
      .optional(),
    
    publishedAt: Joi.date()
      .optional()
  });

  // Generate slug if not provided
  if (!data.slug && data.title) {
    data.slug = slugify(data.title, { 
      lower: true, 
      strict: true,
      remove: /[*+~.()'"!:@]/g 
    });
  }

  return schema.validate(data, { abortEarly: false });
};