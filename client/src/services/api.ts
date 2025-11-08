import axios, { AxiosError } from 'axios';
import type { SearchRequest, SearchResponse, ErrorResponse } from '../types';

// Get API URL from environment variable or use default
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

/**
 * API client instance with default configuration
 */
const apiClient = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000, // 10 second timeout
});

/**
 * Search FAQs by query string
 * 
 * @param query - Search query string
 * @returns Promise with search results
 * @throws Error with user-friendly message
 */
export const searchFAQs = async (query: string): Promise<SearchResponse> => {
  try {
    const payload: SearchRequest = { query };
    
    const response = await apiClient.post<SearchResponse>('/api/search', payload);
    
    return response.data;
    
  } catch (error) {
    // Handle axios errors
    if (axios.isAxiosError(error)) {
      const axiosError = error as AxiosError<ErrorResponse>;
      
      // Server responded with error status
      if (axiosError.response) {
        const errorMessage = axiosError.response.data?.error || 'An error occurred while searching';
        throw new Error(errorMessage);
      }
      
      // Request was made but no response received
      if (axiosError.request) {
        throw new Error('Unable to reach the server. Please check your connection.');
      }
    }
    
    // Unknown error
    throw new Error('An unexpected error occurred. Please try again.');
  }
};

export default apiClient;

