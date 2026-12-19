import { useMutation } from '@tanstack/react-query';
import apiClient from './api';

export function useLogin() {
  return useMutation({
    mutationFn: async (data) => (await apiClient.post('/auth/login', data)).data,
  });
}
