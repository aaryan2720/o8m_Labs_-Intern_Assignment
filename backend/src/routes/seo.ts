import express from 'express';
import Blog from '../models/Blog';
import HeroSlide from '../models/HeroSlide';
import { asyncHandler } from '../middleware/asyncHandler';

const router = express.Router();

// GET /api/seo/sitemap.xml - Generate sitemap
router.get('/sitemap.xml', asyncHandler(async (req: express.Request, res: express.Response


) => {
  const blogs = await Blog.find({ status: 'published' })
    .select('slug updatedAt')
    .sort({ updatedAt: -1 });

  const baseUrl = process.env.FRONTEND_URL || 'http://localhost:3000';
  const currentDate = new Date().toISOString().split('T')[0];

  let sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${baseUrl}</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>${baseUrl}/blog</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.8</priority>
  </url>`;

  // Add blog post URLs
  blogs.forEach(blog => {
    const lastmod = blog.updatedAt.toISOString().split('T')[0];
    sitemap += `
  <url>
    <loc>${baseUrl}/blog/${blog.slug}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.6</priority>
  </url>`;
  });

  sitemap += `
</urlset>`;

  res.set('Content-Type', 'text/xml');
  res.send(sitemap);
}));

// GET /api/seo/robots.txt - Generate robots.txt
router.get('/robots.txt', asyncHandler(async (req: express.Request, res: express.Response) => {
  const baseUrl = process.env.FRONTEND_URL || 'http://localhost:3000';
  
  const robotsTxt = `User-agent: *
Allow: /

Sitemap: ${baseUrl}/api/seo/sitemap.xml`;

  res.set('Content-Type', 'text/plain');
  res.send(robotsTxt);
}));

// GET /api/seo/meta/:slug - Get SEO meta data for blog post
router.get('/meta/:slug', asyncHandler(async (req: express.Request, res: express.Response) => {
  const blog = await Blog.findOne({ 
    slug: req.params.slug, 
    status: 'published' 
  }).select('title metaTitle metaDescription featuredImage slug');

  if (!blog) {
    return res.status(404).json({
      success: false,
      message: 'Blog post not found'
    });
  }

  const baseUrl = process.env.FRONTEND_URL || 'http://localhost:3000';
  
  const seoData = {
    title: blog.metaTitle || blog.title,
    description: blog.metaDescription,
    canonical: `${baseUrl}/blog/${blog.slug}`,
    ogTitle: blog.metaTitle || blog.title,
    ogDescription: blog.metaDescription,
    ogImage: blog.featuredImage,
    ogUrl: `${baseUrl}/blog/${blog.slug}`,
    ogType: 'article'
  };

  return res.status(200).json({
    success: true,
    data: seoData
  });
}));

// GET /api/seo/schema/:slug - Get JSON-LD schema for blog post
router.get('/schema/:slug', asyncHandler(async (req: express.Request, res: express.Response ) => {
  const blog = await Blog.findOne({ 
    slug: req.params.slug, 
    status: 'published' 
  }).select('title excerpt featuredImage author publishedAt updatedAt slug readingTime');

  if (!blog) {
    return res.status(404).json({
      success: false,
      message: 'Blog post not found'
    });
  }

  const baseUrl = process.env.FRONTEND_URL || 'http://localhost:3000';
  
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": blog.title,
    "description": blog.excerpt,
    "image": blog.featuredImage,
    "author": {
      "@type": "Person",
      "name": blog.author
    },
    "publisher": {
      "@type": "Organization",
      "name": "Giakaa Clone",
      "logo": {
        "@type": "ImageObject",
        "url": `${baseUrl}/logo.png`
      }
    },
    "datePublished": blog.publishedAt,
    "dateModified": blog.updatedAt,
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": `${baseUrl}/blog/${blog.slug}`
    },
    "wordCount": Math.round(blog.readingTime * 200), // Estimate word count
    "timeRequired": `PT${blog.readingTime}M`
  };

  return res.status(200).json({
    success: true,
    data: schema
  });
}));

export default router;