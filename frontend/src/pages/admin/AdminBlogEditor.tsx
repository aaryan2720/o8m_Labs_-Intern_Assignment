import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { useQuery, useMutation } from 'react-query';
import { blogService, BlogInput } from '../../services/blogService';
import { toast } from 'react-toastify';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { FaArrowLeft, FaSave, FaEye } from 'react-icons/fa';
import slugify from 'slugify';

const AdminBlogEditor: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const isEditing = !!id;

  const [formData, setFormData] = useState<BlogInput>({
    title: '',
    slug: '',
    content: '',
    excerpt: '',
    featuredImage: '',
    metaTitle: '',
    metaDescription: '',
    status: 'draft',
    author: 'Admin',
    tags: [],
  });

  const [tagInput, setTagInput] = useState('');
  const [showPreview, setShowPreview] = useState(false);

  // Fetch existing blog if editing
  const { isLoading: loadingBlog } = useQuery(
    ['blog', id],
    () => blogService.getById(id!),
    {
      enabled: isEditing,
      onSuccess: (data) => {
        setFormData({
          title: data.title,
          slug: data.slug,
          content: data.content,
          excerpt: data.excerpt || '',
          featuredImage: data.featuredImage || '',
          metaTitle: data.metaTitle || '',
          metaDescription: data.metaDescription || '',
          status: data.status,
          author: data.author,
          tags: data.tags || [],
        });
      },
    }
  );

  // Auto-generate slug from title
  useEffect(() => {
    if (!isEditing && formData.title && !formData.slug) {
      const generatedSlug = slugify(formData.title, {
        lower: true,
        strict: true,
        remove: /[*+~.()'"!:@]/g,
      });
      setFormData((prev) => ({ ...prev, slug: generatedSlug }));
    }
  }, [formData.title, formData.slug, isEditing]);

  // Create/Update mutation
  const mutation = useMutation(
    isEditing
      ? (data: BlogInput) => blogService.update(id!, data)
      : blogService.create,
    {
      onSuccess: () => {
        toast.success(`Blog post ${isEditing ? 'updated' : 'created'} successfully`);
        navigate('/admin/blogs');
      },
      onError: (error: any) => {
        toast.error(error.response?.data?.message || 'Failed to save blog post');
      },
    }
  );

  const handleSubmit = (e: React.FormEvent, status?: 'draft' | 'published') => {
    e.preventDefault();
    const dataToSubmit = status ? { ...formData, status } : formData;
    mutation.mutate(dataToSubmit);
  };

  const handleAddTag = () => {
    const tags = formData.tags || [];
    if (tagInput.trim() && !tags.includes(tagInput.trim().toLowerCase())) {
      setFormData({
        ...formData,
        tags: [...tags, tagInput.trim().toLowerCase()],
      });
      setTagInput('');
    }
  };

  const handleRemoveTag = (tagToRemove: string) => {
    setFormData({
      ...formData,
      tags: (formData.tags || []).filter((tag) => tag !== tagToRemove),
    });
  };

  if (loadingBlog) {
    return <LoadingSpinner fullScreen />;
  }

  return (
    <>
      <Helmet>
        <title>{isEditing ? 'Edit' : 'Create'} Blog Post - Admin</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <div className="bg-giakaa-dark text-white py-6">
          <div className="container-custom">
            <Link
              to="/admin/blogs"
              className="inline-flex items-center gap-2 text-gray-300 hover:text-white mb-4"
            >
              <FaArrowLeft />
              Back to Blog List
            </Link>
            <h1 className="heading-2">{isEditing ? 'Edit' : 'Create'} Blog Post</h1>
          </div>
        </div>

        {/* Form */}
        <div className="container-custom py-8">
          <div className="max-w-4xl mx-auto">
            <form onSubmit={(e) => handleSubmit(e)} className="space-y-6">
              {/* Basic Info */}
              <div className="bg-white rounded-lg shadow p-6 space-y-4">
                <h2 className="text-xl font-bold mb-4">Basic Information</h2>

                <div>
                  <label className="block text-sm font-medium mb-2">Title *</label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) =>
                      setFormData({ ...formData, title: e.target.value })
                    }
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-giakaa-blue"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Slug * (URL-friendly)
                  </label>
                  <input
                    type="text"
                    value={formData.slug}
                    onChange={(e) =>
                      setFormData({ ...formData, slug: e.target.value })
                    }
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-giakaa-blue"
                    pattern="[a-z0-9-]+"
                    required
                  />
                  <p className="text-sm text-gray-500 mt-1">
                    Preview: /blog/{formData.slug || 'your-blog-slug'}
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Author *</label>
                  <input
                    type="text"
                    value={formData.author}
                    onChange={(e) =>
                      setFormData({ ...formData, author: e.target.value })
                    }
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-giakaa-blue"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Featured Image URL
                  </label>
                  <input
                    type="url"
                    value={formData.featuredImage}
                    onChange={(e) =>
                      setFormData({ ...formData, featuredImage: e.target.value })
                    }
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-giakaa-blue"
                    placeholder="https://example.com/image.jpg"
                  />
                  {formData.featuredImage && (
                    <img
                      src={formData.featuredImage}
                      alt="Preview"
                      className="mt-2 w-full max-h-48 object-cover rounded"
                    />
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Excerpt</label>
                  <textarea
                    value={formData.excerpt}
                    onChange={(e) =>
                      setFormData({ ...formData, excerpt: e.target.value })
                    }
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-giakaa-blue"
                    rows={3}
                    maxLength={300}
                    placeholder="Brief summary of the blog post"
                  />
                  <p className="text-sm text-gray-500 mt-1">
                    {(formData.excerpt || '').length}/300 characters
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Tags</label>
                  <div className="flex gap-2 mb-2">
                    <input
                      type="text"
                      value={tagInput}
                      onChange={(e) => setTagInput(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddTag())}
                      className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-giakaa-blue"
                      placeholder="Add a tag and press Enter"
                    />
                    <button
                      type="button"
                      onClick={handleAddTag}
                      className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700"
                    >
                      Add
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {(formData.tags || []).map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center gap-2 bg-blue-50 text-giakaa-blue px-3 py-1 rounded-full text-sm"
                      >
                        {tag}
                        <button
                          type="button"
                          onClick={() => handleRemoveTag(tag)}
                          className="text-red-500 hover:text-red-700"
                        >
                          ×
                        </button>
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-xl font-bold">Content *</h2>
                  <button
                    type="button"
                    onClick={() => setShowPreview(!showPreview)}
                    className="text-sm text-giakaa-blue hover:underline flex items-center gap-2"
                  >
                    <FaEye />
                    {showPreview ? 'Edit' : 'Preview'}
                  </button>
                </div>

                {showPreview ? (
                  <div
                    className="prose prose-lg max-w-none p-4 border border-gray-200 rounded-lg"
                    dangerouslySetInnerHTML={{
                      __html: formData.content.replace(/\n/g, '<br>'),
                    }}
                  />
                ) : (
                  <textarea
                    value={formData.content}
                    onChange={(e) =>
                      setFormData({ ...formData, content: e.target.value })
                    }
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-giakaa-blue font-mono text-sm"
                    rows={20}
                    required
                    placeholder="Write your blog content here (Markdown supported)..."
                  />
                )}
                <p className="text-sm text-gray-500 mt-2">
                  Supports Markdown formatting
                </p>
              </div>

              {/* SEO Settings */}
              <div className="bg-white rounded-lg shadow p-6 space-y-4">
                <h2 className="text-xl font-bold mb-4">SEO Settings</h2>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Meta Title (60 characters max)
                  </label>
                  <input
                    type="text"
                    value={formData.metaTitle}
                    onChange={(e) =>
                      setFormData({ ...formData, metaTitle: e.target.value })
                    }
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-giakaa-blue"
                    maxLength={60}
                    placeholder="Leave empty to use blog title"
                  />
                  <p className="text-sm text-gray-500 mt-1">
                    {(formData.metaTitle || '').length}/60 characters
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Meta Description (160 characters max)
                  </label>
                  <textarea
                    value={formData.metaDescription}
                    onChange={(e) =>
                      setFormData({ ...formData, metaDescription: e.target.value })
                    }
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-giakaa-blue"
                    rows={3}
                    maxLength={160}
                    placeholder="Brief description for search engines"
                  />
                  <p className="text-sm text-gray-500 mt-1">
                    {(formData.metaDescription || '').length}/160 characters
                  </p>
                </div>
              </div>

              {/* Actions */}
              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex flex-wrap gap-4">
                  <button
                    type="submit"
                    disabled={mutation.isLoading}
                    className="btn-primary disabled:opacity-50 flex items-center gap-2"
                  >
                    <FaSave />
                    {mutation.isLoading
                      ? 'Saving...'
                      : `Save as ${formData.status === 'published' ? 'Published' : 'Draft'}`}
                  </button>

                  {formData.status === 'draft' && (
                    <button
                      type="button"
                      onClick={(e) => handleSubmit(e, 'published')}
                      disabled={mutation.isLoading}
                      className="btn-primary bg-giakaa-green hover:bg-green-600 disabled:opacity-50"
                    >
                      Save & Publish
                    </button>
                  )}

                  {formData.status === 'published' && (
                    <button
                      type="button"
                      onClick={(e) => handleSubmit(e, 'draft')}
                      disabled={mutation.isLoading}
                      className="btn-secondary disabled:opacity-50"
                    >
                      Unpublish
                    </button>
                  )}

                  <Link to="/admin/blogs" className="btn-secondary">
                    Cancel
                  </Link>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default AdminBlogEditor;