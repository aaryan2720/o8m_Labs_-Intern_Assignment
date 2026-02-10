import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { useQuery } from 'react-query';
import { blogService } from '../services/blogService';
import LoadingSpinner from '../components/common/LoadingSpinner';
import { FaClock, FaCalendar, FaTag, FaArrowLeft } from 'react-icons/fa';
import DOMPurify from 'dompurify';
import { marked } from 'marked';

const BlogDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();

  const { data: blog, isLoading, error } = useQuery(
    ['blog', slug],
    () => blogService.getBySlug(slug!),
    { enabled: !!slug }
  );

  if (isLoading) {
    return <LoadingSpinner fullScreen />;
  }

  if (error || !blog) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Blog Post Not Found</h1>
          <Link to="/blog" className="text-giakaa-blue hover:underline">
            Return to Blog List
          </Link>
        </div>
      </div>
    );
  }

  // Convert markdown to HTML and sanitize
  const contentHtml = DOMPurify.sanitize(marked.parse(blog.content) as string);

  // Prepare structured data for SEO
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: blog.title,
    description: blog.excerpt,
    image: blog.featuredImage,
    author: {
      '@type': 'Person',
      name: blog.author,
    },
    publisher: {
      '@type': 'Organization',
      name: 'Giakaa',
      logo: {
        '@type': 'ImageObject',
        url: `${window.location.origin}/logo.png`,
      },
    },
    datePublished: blog.publishedAt,
    dateModified: blog.updatedAt,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': window.location.href,
    },
  };

  return (
    <>
      <Helmet>
        <title>{blog.metaTitle || blog.title} - Giakaa Blog</title>
        <meta name="description" content={blog.metaDescription || blog.excerpt} />
        
        {/* Open Graph */}
        <meta property="og:title" content={blog.metaTitle || blog.title} />
        <meta property="og:description" content={blog.metaDescription || blog.excerpt} />
        <meta property="og:type" content="article" />
        <meta property="og:url" content={window.location.href} />
        {blog.featuredImage && <meta property="og:image" content={blog.featuredImage} />}
        
        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={blog.metaTitle || blog.title} />
        <meta name="twitter:description" content={blog.metaDescription || blog.excerpt} />
        {blog.featuredImage && <meta name="twitter:image" content={blog.featuredImage} />}
        
        {/* Canonical URL */}
        <link rel="canonical" href={window.location.href} />
        
        {/* Structured Data */}
        <script type="application/ld+json">{JSON.stringify(structuredData)}</script>
      </Helmet>

      <div className="min-h-screen bg-white">
        {/* Back Button */}
        <div className="bg-gray-50 border-b border-gray-200">
          <div className="container-custom py-4">
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 text-gray-600 hover:text-giakaa-blue transition-colors"
            >
              <FaArrowLeft />
              <span>Back to Blog</span>
            </Link>
          </div>
        </div>

        {/* Article Header */}
        <article className="container-custom py-12">
          <header className="max-w-4xl mx-auto mb-8">
            {/* Featured Image */}
            {blog.featuredImage && (
              <img
                src={blog.featuredImage}
                alt={blog.title}
                className="w-full h-[400px] object-cover rounded-lg mb-8"
              />
            )}

            {/* Meta Info */}
            <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 mb-6">
              <span className="flex items-center gap-2">
                <FaCalendar />
                {new Date(blog.publishedAt || blog.createdAt).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </span>
              <span className="flex items-center gap-2">
                <FaClock />
                {blog.readingTime} min read
              </span>
              <span className="text-gray-700 font-medium">By {blog.author}</span>
            </div>

            {/* Title */}
            <h1 className="heading-1 mb-6">{blog.title}</h1>

            {/* Excerpt */}
            {blog.excerpt && (
              <p className="text-xl text-gray-600 leading-relaxed">{blog.excerpt}</p>
            )}

            {/* Tags */}
            {blog.tags.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-6">
                {blog.tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1 text-sm bg-blue-50 text-giakaa-blue px-3 py-1 rounded-full"
                  >
                    <FaTag size={12} />
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </header>

          {/* Article Content */}
          <div
            className="prose prose-lg max-w-4xl mx-auto
                       prose-headings:font-bold prose-headings:text-gray-900
                       prose-a:text-giakaa-blue prose-a:no-underline hover:prose-a:underline
                       prose-img:rounded-lg prose-img:shadow-lg
                       prose-pre:bg-gray-900 prose-pre:text-gray-100
                       prose-code:text-giakaa-blue prose-code:bg-gray-100 prose-code:px-1 prose-code:rounded"
            dangerouslySetInnerHTML={{ __html: contentHtml }}
          />

          {/* Article Footer */}
          <footer className="max-w-4xl mx-auto mt-12 pt-8 border-t border-gray-200">
            <div className="text-sm text-gray-500">
              Last updated: {new Date(blog.updatedAt).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </div>
          </footer>
        </article>
      </div>
    </>
  );
};

export default BlogDetailPage;