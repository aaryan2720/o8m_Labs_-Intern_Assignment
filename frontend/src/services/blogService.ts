import { api } from './api';

export interface Blog {
  _id: string;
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
  createdAt: string;
  updatedAt: string;
  publishedAt?: string;
}

export interface BlogInput {
  title: string;
  slug?: string;
  content: string;
  excerpt?: string;
  featuredImage?: string;
  metaTitle?: string;
  metaDescription?: string;
  status: 'draft' | 'published';
  author: string;
  tags?: string[];
}

export interface BlogListResponse {
  blogs: Blog[];
  pagination: {
    currentPage: number;
    totalPages: number;
    totalCount: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
}

export const blogService = {
  // Get all blogs with pagination
  getAll: async (params?: {
    page?: number;
    limit?: number;
    status?: string;
    tag?: string;
    search?: string;
  }): Promise<BlogListResponse> => {
    const response = await api.get('/api/blogs', { params });
    return response.data.data;
  },

  // Get blog by slug
  getBySlug: async (slug: string): Promise<Blog> => {
    const response = await api.get(`/api/blogs/${slug}`);
    return response.data.data;
  },

  // Get blog by ID (admin)
  getById: async (id: string): Promise<Blog> => {
    const response = await api.get(`/api/blogs/admin/${id}`);
    return response.data.data;
  },

  // Create new blog
  create: async (data: BlogInput): Promise<Blog> => {
    const response = await api.post('/api/blogs', data);
    return response.data.data;
  },

  // Update blog
  update: async (id: string, data: Partial<BlogInput>): Promise<Blog> => {
    const response = await api.put(`/api/blogs/${id}`, data);
    return response.data.data;
  },

  // Delete blog
  delete: async (id: string): Promise<void> => {
    await api.delete(`/api/blogs/${id}`);
  },

  // Toggle publish status
  togglePublish: async (id: string): Promise<Blog> => {
    const response = await api.patch(`/api/blogs/${id}/publish`);
    return response.data.data;
  },

  // Get all tags
  getTags: async (): Promise<string[]> => {
    const response = await api.get('/api/blogs/tags/all');
    return response.data.data;
  },
};