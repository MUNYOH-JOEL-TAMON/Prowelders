import api from './api';

export const reviewService = {
  postRating: async (welderProfileId: number, rating: number) => {
    const response = await api.post(`/welders/${welderProfileId}/reviews`, { rating });
    return response.data;
  }
};
