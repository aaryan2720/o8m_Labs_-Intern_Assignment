import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from 'react-query';
import { heroService, HeroSlideInput } from '../../services/heroService';
import { toast } from 'react-toastify';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { FaArrowLeft, FaEdit, FaTrash, FaPlus, FaEye, FaEyeSlash } from 'react-icons/fa';

const AdminHero: React.FC = () => {
  const queryClient = useQueryClient();
  const [showForm, setShowForm] = useState(false);
  const [editingSlide, setEditingSlide] = useState<string | null>(null);

  const { data: slides, isLoading } = useQuery('heroSlides', heroService.getAll);

  const deleteMutation = useMutation(heroService.delete, {
    onSuccess: () => {
      queryClient.invalidateQueries('heroSlides');
      toast.success('Hero slide deleted successfully');
    },
    onError: () => {
      toast.error('Failed to delete hero slide');
    },
  });

  const toggleMutation = useMutation(heroService.toggleActive, {
    onSuccess: () => {
      queryClient.invalidateQueries('heroSlides');
      toast.success('Hero slide status updated');
    },
    onError: () => {
      toast.error('Failed to update hero slide status');
    },
  });

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this hero slide?')) {
      deleteMutation.mutate(id);
    }
  };

  const handleToggle = (id: string) => {
    toggleMutation.mutate(id);
  };

  return (
    <>
      <Helmet>
        <title>Manage Hero Slider - Admin</title>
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
            <h1 className="heading-2">Hero Slider Management</h1>
            <p className="text-gray-300 mt-2">
              Manage homepage hero slider images and content
            </p>
          </div>
        </div>

        {/* Content */}
        <div className="container-custom section-padding">
          {/* Add New Button */}
          <div className="mb-6">
            <button
              onClick={() => {
                setShowForm(true);
                setEditingSlide(null);
              }}
              className="btn-primary flex items-center gap-2"
            >
              <FaPlus />
              Add New Hero Slide
            </button>
          </div>

          {/* Form Modal */}
          {showForm && (
            <HeroSlideForm
              slideId={editingSlide}
              onClose={() => {
                setShowForm(false);
                setEditingSlide(null);
              }}
            />
          )}

          {/* Slides List */}
          {isLoading ? (
            <div className="flex justify-center py-12">
              <LoadingSpinner size="lg" />
            </div>
          ) : slides && slides.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {slides.map((slide) => (
                <div key={slide._id} className="card">
                  {/* Preview */}
                  <div className="relative mb-4">
                    {slide.mediaType === 'image' ? (
                      <img
                        src={slide.mediaUrl}
                        alt={slide.title}
                        className="w-full h-48 object-cover rounded-lg"
                      />
                    ) : (
                      <video
                        src={slide.mediaUrl}
                        className="w-full h-48 object-cover rounded-lg"
                      />
                    )}
                    <div
                      className={`absolute top-2 right-2 px-2 py-1 rounded text-xs font-medium ${
                        slide.isActive
                          ? 'bg-green-500 text-white'
                          : 'bg-gray-500 text-white'
                      }`}
                    >
                      {slide.isActive ? 'Active' : 'Inactive'}
                    </div>
                  </div>

                  {/* Content */}
                  <h3 className="text-lg font-bold mb-2">{slide.title}</h3>
                  <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                    {slide.description}
                  </p>
                  <div className="text-sm text-gray-500 mb-4">
                    Order: {slide.displayOrder}
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleToggle(slide._id)}
                      className="flex-1 px-3 py-2 text-sm border border-gray-300 rounded hover:bg-gray-50 flex items-center justify-center gap-2"
                    >
                      {slide.isActive ? <FaEyeSlash /> : <FaEye />}
                      {slide.isActive ? 'Hide' : 'Show'}
                    </button>
                    <button
                      onClick={() => {
                        setEditingSlide(slide._id);
                        setShowForm(true);
                      }}
                      className="px-3 py-2 text-sm bg-giakaa-blue text-white rounded hover:bg-blue-600 flex items-center gap-2"
                    >
                      <FaEdit />
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(slide._id)}
                      className="px-3 py-2 text-sm bg-red-600 text-white rounded hover:bg-red-700"
                    >
                      <FaTrash />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-white rounded-lg shadow">
              <p className="text-gray-600 mb-4">No hero slides yet</p>
              <button
                onClick={() => setShowForm(true)}
                className="btn-primary"
              >
                Create Your First Slide
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

// Separate Component for Hero Slide Form
const HeroSlideForm: React.FC<{
  slideId: string | null;
  onClose: () => void;
}> = ({ slideId, onClose }) => {
  const queryClient = useQueryClient();
  const [formData, setFormData] = useState<HeroSlideInput>({
    title: '',
    description: '',
    mediaUrl: '',
    mediaType: 'image',
    ctaText: '',
    ctaLink: '',
    displayOrder: 0,
    isActive: true,
  });

  // Fetch existing slide data if editing
  useQuery(['heroSlide', slideId], () => heroService.getById(slideId!), {
    enabled: !!slideId,
    onSuccess: (data) => {
      setFormData({
        title: data.title,
        description: data.description,
        mediaUrl: data.mediaUrl,
        mediaType: data.mediaType,
        ctaText: data.ctaText,
        ctaLink: data.ctaLink,
        displayOrder: data.displayOrder,
        isActive: data.isActive,
      });
    },
  });

  const mutation = useMutation(
    slideId
      ? (data: HeroSlideInput) => heroService.update(slideId, data)
      : heroService.create,
    {
      onSuccess: () => {
        queryClient.invalidateQueries('heroSlides');
        toast.success(`Hero slide ${slideId ? 'updated' : 'created'} successfully`);
        onClose();
      },
      onError: () => {
        toast.error(`Failed to ${slideId ? 'update' : 'create'} hero slide`);
      },
    }
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    mutation.mutate(formData);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6">
        <h2 className="text-2xl font-bold mb-6">
          {slideId ? 'Edit Hero Slide' : 'Add New Hero Slide'}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Title *</label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-giakaa-blue"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Description *</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-giakaa-blue"
              rows={3}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Media URL *</label>
            <input
              type="url"
             value={formData.mediaUrl}
              onChange={(e) => setFormData({ ...formData, mediaUrl: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-giakaa-blue"
              placeholder="https://example.com/image.jpg"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Media Type *</label>
            <select
              value={formData.mediaType}
              onChange={(e) =>
                setFormData({ ...formData, mediaType: e.target.value as 'image' | 'video' })
              }
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-giakaa-blue"
            >
              <option value="image">Image</option>
              <option value="video">Video</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">CTA Text *</label>
            <input
              type="text"
              value={formData.ctaText}
              onChange={(e) => setFormData({ ...formData, ctaText: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-giakaa-blue"
              placeholder="Learn More"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">CTA Link *</label>
            <input
              type="url"
              value={formData.ctaLink}
              onChange={(e) => setFormData({ ...formData, ctaLink: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-giakaa-blue"
              placeholder="/blog"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Display Order</label>
            <input
              type="number"
              value={formData.displayOrder}
              onChange={(e) =>
                setFormData({ ...formData, displayOrder: parseInt(e.target.value) })
              }
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-giakaa-blue"
              min="0"
            />
          </div>

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="isActive"
              checked={formData.isActive}
              onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
              className="w-4 h-4"
            />
            <label htmlFor="isActive" className="text-sm font-medium">
              Active
            </label>
          </div>

          <div className="flex gap-4 pt-4">
            <button
              type="submit"
              disabled={mutation.isLoading}
              className="flex-1 btn-primary disabled:opacity-50"
            >
              {mutation.isLoading ? 'Saving...' : slideId ? 'Update' : 'Create'}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex-1 btn-secondary"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AdminHero;