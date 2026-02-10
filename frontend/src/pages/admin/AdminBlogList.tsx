import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from 'react-query';
import { blogService } from '../../services/blogService';
import { toast } from 'react-toastify';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { FaArrowLeft, FaEdit, FaTrash, FaPlus, FaEye } from 'react-icons/fa';

const AdminBlogList: React.FC = () => {
  const queryClient = useQueryClient();
  const [currentPage, setCurrentPage] = useState(1);
  const [statusFilter, setStatusFilter] = useState<string>('');

  const { data, isLoading } = useQuery(
    ['adminBlogs', currentPage, statusFilter],
    () =>
      blogService.getAll({
        page: currentPage,
        limit: 10,
        status: statusFilter || undefined,
      }),
    { keepPreviousData: true }
  );

  const deleteMutation = useMutation(blogService.delete, {
    onSuccess: () => {
      queryClient.invalidateQueries('adminBlogs');
      toast.success('Blog post deleted successfully');
    },
    onError: () => {
      toast.error('Failed to delete blog post');
    },
  });

  const togglePublishMutation = useMutation(blogService.togglePublish, {
    onSuccess: () => {
      queryClient.invalidateQueries('adminBlogs');
      toast.success('Blog status updated');
    },
    onError: () => {
      toast.error('Failed to update blog status');
    },
  });

  const handleDelete = (id: string, title: string) => {
    if (window.confirm(`Are you sure you want to delete "${title}"?`)) {
      deleteMutation.mutate(id);
    }
  };

  const handleTogglePublish = (id: string) => {
    togglePublishMutation.mutate(id);
  };

  return (
    <>
      <Helmet>
        <title>Manage Blog Posts - Admin</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <div className="bg-giakaa-dark text-white py-8">
          <div className="container-custom">
            <Link
              to="/admin"
              className="inline-flex items-center gap-2 text-gray-300 hover:text-white mb-4"
            >
              <FaArrowLeft />
              Back to Dashboard
            </Link>
            <div className="flex justify-between items-center">
              <div>
                <h1 className="heading-2">Blog Management</h1>
                <p className="text-gray-300 mt-2">Create and manage SEO-optimized blog posts</p>
              </div>
              <Link to="/admin/blogs/new" className="btn-primary bg-giakaa-green hover:bg-green-600 flex items-center gap-2">
                <FaPlus />
                New Blog Post
              </Link>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white border-b border-gray-200">
          <div className="container-custom py-4">
            <select
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-giakaa-blue"
            >
              <option value="">All Status</option>
              <option value="published">Published</option>
              <option value="draft">Draft</option>
            </select>
          </div>
        </div>

        {/* Content */}
        <div className="container-custom section-padding">
          {isLoading ? (
            <div className="flex justify-center py-12">
              <LoadingSpinner size="lg" />
            </div>
          ) : data && data.blogs.length > 0 ? (
            <>
              {/* Blog List Table */}
              <div className="bg-white rounded-lg shadow overflow-hidden">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b border-gray-200">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                        Title
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                        Status
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                        Author
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                        Date
                      </th>
                      <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {data.blogs.map((blog) => (
                      <tr key={blog._id} className="hover:bg-gray-50">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            {blog.featuredImage && (
                              <img
                                src={blog.featuredImage}
                                alt={blog.title}
                                className="w-12 h-12 object-cover rounded"
                              />
                            )}
                            <div>
                              <div className="font-medium text-gray-900">{blog.title}</div>
                              <div className="text-sm text-gray-500">/blog/{blog.slug}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span
                            className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                              blog.status === 'published'
                                ? 'bg-green-100 text-green-800'
                                : 'bg-yellow-100 text-yellow-800'
                            }`}
                          >
                            {blog.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-900">{blog.author}</td>
                        <td className="px-6 py-4 text-sm text-gray-500">
                          {new Date(blog.publishedAt || blog.createdAt).toLocaleDateString()}
                        </td>
                        <td className="px-6 py-4 text-right">
                          <div className="flex justify-end gap-2">
                            {blog.status === 'published' && (
                              <Link
                                to={`/blog/${blog.slug}`}
                                target="_blank"
                                className="px-3 py-1 text-sm text-gray-600 hover:text-giakaa-blue"
                                title="View"
                              >
                                <FaEye />
                              </Link>
                            )}
                            <button
                              onClick={() => handleTogglePublish(blog._id)}
                              className="px-3 py-1 text-sm bg-giakaa-blue text-white rounded hover:bg-blue-600"
                            >
                              {blog.status === 'published' ? 'Unpublish' : 'Publish'}
                            </button>
                            <Link
                              to={`/admin/blogs/edit/${blog._id}`}
                              className="px-3 py-1 text-sm bg-gray-600 text-white rounded hover:bg-gray-700 flex items-center gap-1"
                            >
                              <FaEdit />
                              Edit
                            </Link>
                            <button
                              onClick={() => handleDelete(blog._id, blog.title)}
                              className="px-3 py-1 text-sm bg-red-600 text-white rounded hover:bg-red-700"
                            >
                              <FaTrash />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              {data.pagination.totalPages > 1 && (
                <div className="flex justify-center gap-2 mt-6">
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
          ) : (
            <div className="text-center py-12 bg-white rounded-lg shadow">
              <p className="text-gray-600 mb-4">No blog posts yet</p>
              <Link to="/admin/blogs/new" className="btn-primary">
                Create Your First Blog Post
              </Link>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default AdminBlogList;