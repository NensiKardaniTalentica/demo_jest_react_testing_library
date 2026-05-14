import { screen } from '@testing-library/react';
import { Route, Routes } from 'react-router-dom';
import ProtectedRoute from '../ProtectedRoute';
import { renderWithStore } from '../../__mocks__/renderUtils';
import { authenticatedState } from '../../__mocks__/userData';

describe('ProtectedRoute', () => {
  it('redirects unauthenticated user to /login', () => {
    renderWithStore(
      <Routes>
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <div>Protected Content</div>
            </ProtectedRoute>
          }
        />
        <Route path="/login" element={<div>Login Page</div>} />
      </Routes>,
      {},
      ['/dashboard'],
    );

    expect(screen.getByText('Login Page')).toBeInTheDocument();
    expect(screen.queryByText('Protected Content')).not.toBeInTheDocument();
  });

  it('renders children when authenticated', () => {
    renderWithStore(
      <ProtectedRoute>
        <div>Protected Content</div>
      </ProtectedRoute>,
      authenticatedState,
      ['/dashboard'],
    );

    expect(screen.getByText('Protected Content')).toBeInTheDocument();
  });
});
