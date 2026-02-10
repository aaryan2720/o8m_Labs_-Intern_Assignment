import { api } from './api';

export interface HeroSlide {
  _id: string;
  title: string;
  description: string;
  mediaUrl: string;
  mediaType: 'image' | 'video';
  ctaText: string;
  ctaLink: string;
  displayOrder: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface HeroSlideInput {
  title: string;
  description: string;
  mediaUrl: string;
  mediaType: 'image' | 'video';
  ctaText: string;
  ctaLink: string;
  displayOrder: number;
  isActive: boolean;
}

export const heroService = {
  // Get all hero slides
  getAll: async (): Promise<HeroSlide[]> => {
    const response = await api.get('/api/hero');
    return response.data.data;
  },

  // Get single hero slide
  getById: async (id: string): Promise<HeroSlide> => {
    const response = await api.get(`/api/hero/${id}`);
    return response.data.data;
  },

  // Create new hero slide
  create: async (data: HeroSlideInput): Promise<HeroSlide> => {
    const response = await api.post('/api/hero', data);
    return response.data.data;
  },

  // Update hero slide
  update: async (id: string, data: Partial<HeroSlideInput>): Promise<HeroSlide> => {
    const response = await api.put(`/api/hero/${id}`, data);
    return response.data.data;
  },

  // Delete hero slide
  delete: async (id: string): Promise<void> => {
    await api.delete(`/api/hero/${id}`);
  },

  // Toggle active status
  toggleActive: async (id: string): Promise<HeroSlide> => {
    const response = await api.patch(`/api/hero/${id}/toggle`);
    return response.data.data;
  },
};