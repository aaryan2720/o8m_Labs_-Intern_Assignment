import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { useQuery } from 'react-query';
import { blogService } from '../services/blogService';
import LoadingSpinner from '../components/common/LoadingSpinner';
import { FaClock, FaCalendar, FaTag } from 'react-icons/fa';

const BlogListPage: React.FC = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedTag, setSelectedTag] = useState<string | undefined>();
  const [searchQuery, setSearchQuery] = useState('');

  const { data, isLoading, error } = useQuery(
    ['blogs', currentPage, selectedTag, searchQuery],
    () =>
      blogService.getAll({
        page: currentPage,
        limit: 9,
        status: 'published',
        tag: selectedTag,
        search: searchQuery,
      }),
    { keepPreviousData: true }
  );

  const { data: tags } = useQuery('blogTags', blogService.getTags);

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setCurrentPage(1);
  };

  return (
    <>
      <Helmet>
        <title>Blog & Insights - Giakaa</title>
        <meta
          name="description"
          content="Explore the latest insights, articles, and best practices from Giakaa's team of experts."
        />
        <meta property="og:title" content="Blog & Insights - Giakaa" />
        <meta property="og:type" content="website" />
        <link rel="canonical" href={`${window.location.origin}/blog`} />
      </Helmet>

      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <div className="bg-gradient-to-r from-giakaa-blue to-blue-700 text-white py-20">
          <div className="container-custom text-center">
            <h1 className="heading-1 mb-4">Blog & Insights</h1>
            <p className="text-xl">
              Explore the latest trends, insights, and best practices in technology
            </p>
          </div>
        </div>

        {/* Search and Filter */}
        <div className="bg-white shadow-sm border-b border-gray-200">
          <div className="container-custom py-6">
            <div className="flex flex-col md:flex-row gap-4">
              {/* Search */}
              <form onSubmit={handleSearch} className="flex-1">
                <input
                  type="text"
                  placeholder="Search articles..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-giakaa-blue focus:border-transparent"
                />
              </form>

              {/* Tag Filter */}
              <select
                value={selectedTag || ''}
                onChange={(e) => {
                  setSelectedTag(e.target.value || undefined);
                  setCurrentPage(1);
                }}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-giakaa-blue focus:border-transparent"
              >
                <option value="">All Tags</option>
                {tags?.map((tag) => (
                  <option key={tag} value={tag}>
                    {tag}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Blog Grid */}
        <div className="container-custom section-padding">
          {isLoading ? (
            <div className="flex justify-center py-12">
              <LoadingSpinner size="lg" />
            </div>
          ) : error ? (
            <div className="text-center py-12">
              <p className="text-red-600">Failed to load blog posts</p>
            </div>
          ) : data?.blogs.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-600">No blog posts found</p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {data?.blogs.map((blog) => (
                  <Link
                    key={blog._id}
                    to={`/blog/${blog.slug}`}
                    className="card hover:transform hover:-translate-y-2 transition-all group"
                  >
                    {blog.featuredImage && (
                      <img
                        src={blog.featuredImage}
                        alt={blog.title}
                        className="w-full h-48 object-cover rounded-lg mb-4"
                        loading="lazy"
                      />
                    )}

                    <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                      <span className="flex items-center gap-1">
                        <FaCalendar size={14} />
                        {new Date(blog.publishedAt || blog.createdAt).toLocaleDateString()}
                      </span>
                      <span className="flex items-center gap-1">
                        <FaClock size={14} />
                        {blog.readingTime} min read
                      </span>
                    </div>

                    <h3 className="text-xl font-bold mb-2 group-hover:text-giakaa-blue transition-colors">
                      {blog.title}
                    </h3>

                    <p className="text-gray-600 mb-4 line-clamp-3">{blog.excerpt}</p>

                    {blog.tags.length > 0 && (
                      <div className="flex flex-wrap gap-2">
                        {blog.tags.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className="inline-flex items-center gap-1 text-xs bg-blue-50 text-giakaa-blue px-2 py-1 rounded"
                          >
                            <FaTag size={10} />
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </Link>
                ))}
              </div>

              {/* Pagination */}
              {data && data.pagination.totalPages > 1 && (
                <div className="flex justify-center gap-2 mt-12">
                  <button
                    onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                    disabled={!data.pagination.hasPrev}
                    className="px-4 py-2 border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
                  >
                    Previous
                  </button>

                  <span className="px-4 py-2">
                    Page {data.pagination.currentPage} of {data.pagination.totalPages}
                  </span>

                  <button
                    onClick={() => setCurrentPage((p) => p + 1)}
                    disabled={!data.pagination.hasNext}
                    className="px-4 py-2 border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
                  >
                    Next
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </>
  );
};

export default BlogListPage;