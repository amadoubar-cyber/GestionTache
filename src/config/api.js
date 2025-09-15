const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const apiConfig = {
  baseURL: API_BASE_URL,
  endpoints: {
    auth: {
      signup: '/auth/signup',
      login: '/auth/login',
      forgotPassword: '/auth/forgot-password',
      verify: '/auth/verify'
    },
    tasks: {
      getAll: '/tasks',
      create: '/tasks',
      update: (id) => `/tasks/${id}`,
      delete: (id) => `/tasks/${id}`
    }
  }
};

export const apiRequest = async (url, options = {}) => {
  const token = localStorage.getItem('token');
  
  const config = {
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` })
    },
    ...options
  };

  try {
    const response = await fetch(`${apiConfig.baseURL}${url}`, config);
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Une erreur est survenue');
    }

    return data;
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
};
