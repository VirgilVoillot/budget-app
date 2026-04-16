import apiClient from './apiClient';
import { Stock, StockSearchResult, CreateStockRequest } from '../types';

export const stockService = {
  getStocks: async (): Promise<Stock[]> => {
    const response = await apiClient.get<Stock[]>('/stocks');
    return response.data;
  },

  searchStocks: async (query: string): Promise<StockSearchResult[]> => {
    const response = await apiClient.get<StockSearchResult[]>(`/stocks/search?q=${query}`);
    return response.data;
  },

  addStock: async (stock: CreateStockRequest): Promise<void> => {
    await apiClient.post('/stocks', stock);
  }
};
