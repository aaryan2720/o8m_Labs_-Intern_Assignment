import mongoose, { Schema, Document } from 'mongoose';
import slugify from 'slugify';

export interface IBlog extends Document {
  title: string;
  slug: string;
  content: string;
  excerpt: string;
  featuredImage: string;
  metaTitle: string;
  metaDescription: string;
  status: 'draft' | 'published';
  author: string;
  tags: string[];
  readingTime: number;
  createdAt: Date;
  updatedAt: Date;
  publishedAt?: Date;
}

const BlogSchema: Schema = new Schema({
  title: {
    type: String,
    required: true,
    trim: true,
    maxlength: 200
  },
  slug: {
    type: String,
    unique: true,
    required: true,
    trim: true,
    lowercase: true
  },
  content: {
    type: String,
    required: true
  },
  excerpt: {
    type: String,
    trim: true,
    maxlength: 300
  },
  featuredImage: {
    type: String,
    trim: true
  },
  metaTitle: {
    type: String,
    trim: true,
    maxlength: 60
  },
  metaDescription: {
    type: String,
    trim: true,
    maxlength: 160
  },
  status: {
    type: String,
    enum: ['draft', 'published'],
    default: 'draft'
  },
  author: {
    type: String,
    required: true,
    trim: true
  },
  tags: [{
    type: String,
    trim: true,
    lowercase: true
  }],
  readingTime: {
    type: Number,
    default: 0
  },
  publishedAt: {
    type: Date
  }
}, {
  timestamps: true
});

// Indexes for efficient querying
BlogSchema.index({ slug: 1 });
BlogSchema.index({ status: 1, publishedAt: -1 });
BlogSchema.index({ tags: 1 });
BlogSchema.index({ createdAt: -1 });

// Pre-save middleware to generate slug and reading time
BlogSchema.pre('save', function(next) {
  const blog = this as IBlog;
  
  // Generate slug if not provided
  if (!blog.slug && blog.title) {
    blog.slug = slugify(blog.title, { 
      lower: true, 
      strict: true,
      remove: /[*+~.()'"!:@]/g 
    });
  }
  
  // Calculate reading time (assuming 200 words per minute)
  if (blog.content) {
    const wordCount = blog.content.split(' ').length;
    blog.readingTime = Math.ceil(wordCount / 200);
  }

  // Set published date when status changes to published
  if (blog.status === 'published' && !blog.publishedAt) {
    blog.publishedAt = new Date();
  }

  // Generate excerpt if not provided
  if (!blog.excerpt && blog.content) {
    blog.excerpt = blog.content.replace(/<[^>]*>/g, '').substring(0, 200) + '...';
  }

  next();
});

export default mongoose.model<IBlog>('Blog', BlogSchema);