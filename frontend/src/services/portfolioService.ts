import api from './api';

export interface PortfolioItem {
  id: number;
  welder_profile_id: number;
  title: string;
  description: string;
  image_url: string;
  created_at: string;
}

export const portfolioService = {
  getPortfolioItems: async (): Promise<PortfolioItem[]> => {
    const response = await api.get('/portfolio');
    return response.data.data.items;
  },

  postPortfolioItem: async (formData: FormData): Promise<PortfolioItem> => {
    // We send FormData because it might contain a File object
    const response = await api.post('/portfolio', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data.data;
  }
};
