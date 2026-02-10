import Joi from 'joi';

export const validateHeroSlide = (data: any) => {
  const schema = Joi.object({
    title: Joi.string()
      .trim()
      .max(100)
      .required()
      .messages({
        'string.empty': 'Title is required',
        'string.max': 'Title cannot exceed 100 characters'
      }),
    
    description: Joi.string()
      .trim()
      .max(500)
      .required()
      .messages({
        'string.empty': 'Description is required',
        'string.max': 'Description cannot exceed 500 characters'
      }),
    
    mediaUrl: Joi.string()
      .trim()
      .uri()
      .required()
      .messages({
        'string.empty': 'Media URL is required',
        'string.uri': 'Media URL must be a valid URL'
      }),
    
    mediaType: Joi.string()
      .valid('image', 'video')
      .required()
      .messages({
        'any.only': 'Media type must be either "image" or "video"'
      }),
    
    ctaText: Joi.string()
      .trim()
      .max(50)
      .required()
      .messages({
        'string.empty': 'CTA text is required',
        'string.max': 'CTA text cannot exceed 50 characters'
      }),
    
    ctaLink: Joi.string()
      .trim()
      .uri()
      .required()
      .messages({
        'string.empty': 'CTA link is required',
        'string.uri': 'CTA link must be a valid URL'
      }),
    
    displayOrder: Joi.number()
      .integer()
      .min(0)
      .default(0)
      .messages({
        'number.min': 'Display order must be a positive number'
      }),
    
    isActive: Joi.boolean()
      .default(true)
  });

  return schema.validate(data, { abortEarly: false });
};