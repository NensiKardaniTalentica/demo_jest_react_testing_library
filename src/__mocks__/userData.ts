import type { User } from '../store/authSlice';

export const mockUser: User = {
  id: 1,
  username: 'emilys',
  email: 'emily.johnson@x.dummyjson.com',
  firstName: 'Emily',
  lastName: 'Johnson',
  gender: 'female',
  image: 'https://dummyjson.com/icon/emilys/128',
  accessToken: 'mock-access-token-abc123',
  refreshToken: 'mock-refresh-token-xyz456',
};

export const mockCredentials = {
  username: 'emilys',
  password: 'emilyspass',
};

// Auth state when logged in — used to preload test store
export const authenticatedState = {
  auth: {
    user: mockUser,
    isAuthenticated: true,
    loading: false,
    error: null,
  },
};

// Auth state when logged out
export const unauthenticatedState = {
  auth: {
    user: null,
    isAuthenticated: false,
    loading: false,
    error: null,
  },
};

// Auth state while a login request is in-flight
export const loadingState = {
  auth: {
    user: null,
    isAuthenticated: false,
    loading: true,
    error: null,
  },
};

// Auth state after a failed login
export const errorState = {
  auth: {
    user: null,
    isAuthenticated: false,
    loading: false,
    error: 'Invalid credentials',
  },
};
