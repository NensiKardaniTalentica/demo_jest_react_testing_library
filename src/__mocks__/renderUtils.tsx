import { ReactElement } from 'react';
import { render } from '@testing-library/react';
import { configureStore } from '@reduxjs/toolkit';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router-dom';
import authReducer from '../store/authSlice';
import type { RootState } from '../store/store';

export function renderWithStore(
  ui: ReactElement,
  preloadedState: Partial<RootState> = {},
  initialEntries: string[] = ['/'],
) {
  const store = configureStore({ reducer: { auth: authReducer }, preloadedState });
  render(
    <Provider store={store}>
      <MemoryRouter initialEntries={initialEntries}>{ui}</MemoryRouter>
    </Provider>,
  );
  return store;
}
