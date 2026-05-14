import authReducer, { logout, loginUser } from '../authSlice';
import { mockUser } from '../../__mocks__/userData';

describe('authSlice', () => {
  it('returns initial state', () => {
    expect(authReducer(undefined, { type: '' })).toEqual({
      user: null,
      isAuthenticated: false,
      loading: false,
      error: null,
    });
  });

  describe('login reducer', () => {
    it('sets loading on pending', () => {
      const state = authReducer(undefined, loginUser.pending('', { username: '', password: '' }));
      expect(state.loading).toBe(true);
      expect(state.error).toBeNull();
    });

    it('sets user and isAuthenticated on fulfilled', () => {
      const state = authReducer(
        undefined,
        loginUser.fulfilled(mockUser, '', { username: '', password: '' }),
      );
      expect(state.user).toEqual(mockUser);
      expect(state.isAuthenticated).toBe(true);
      expect(state.loading).toBe(false);
    });

    it('sets error on rejected', () => {
      const state = authReducer(
        undefined,
        loginUser.rejected(null, '', { username: '', password: '' }, 'Invalid credentials'),
      );
      expect(state.error).toBe('Invalid credentials');
      expect(state.loading).toBe(false);
    });

    it('falls back to "Login failed" when rejected without a payload', () => {
      const state = authReducer(
        undefined,
        loginUser.rejected(null, '', { username: '', password: '' }),
      );
      expect(state.error).toBe('Login failed');
      expect(state.loading).toBe(false);
    });
  });

  describe('logout reducer', () => {
    it('clears auth state', () => {
      const loggedIn = {
        user: mockUser,
        isAuthenticated: true,
        loading: false,
        error: null,
      };
      expect(authReducer(loggedIn, logout())).toEqual({
        user: null,
        isAuthenticated: false,
        loading: false,
        error: null,
      });
    });
  });
});
