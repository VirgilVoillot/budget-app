import apiClient from './apiClient';
import { FinancialItem, CreateFinancialItemRequest } from '../types';

export const financialItemService = {
  getItems: async (): Promise<FinancialItem[]> => {
    const response = await apiClient.get<FinancialItem[]>('/financialitems');
    return response.data;
  },

  addItem: async (item: CreateFinancialItemRequest): Promise<void> => {
    await apiClient.post('/financialitems', item);
  },

  deleteItem: async (id: string): Promise<void> => {
    await apiClient.delete(`/financialitems/${id}`);
  }
};
