import store from '../store';

describe('store', () => {
  it('initializes with correct default state', () => {
    expect(store.getState()).toEqual({
      auth: {
        user: null,
        isAuthenticated: false,
        loading: false,
        error: null,
      },
    });
  });
});
