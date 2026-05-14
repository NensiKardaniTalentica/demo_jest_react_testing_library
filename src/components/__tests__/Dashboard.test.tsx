import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Route, Routes } from 'react-router-dom';
import Dashboard from '../Dashboard';
import { renderWithStore } from '../../__mocks__/renderUtils';
import { authenticatedState } from '../../__mocks__/userData';

describe('Dashboard', () => {
  it('renders dashboard with user info', () => {
    renderWithStore(<Dashboard />, authenticatedState, ['/dashboard']);

    expect(screen.getByText('Emily Johnson')).toBeInTheDocument();
    expect(screen.getByText('emilys')).toBeInTheDocument();
    expect(screen.getByText('emily.johnson@x.dummyjson.com')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Logout' })).toBeInTheDocument();
  });

  it('dispatches logout and navigates to /login', async () => {
    renderWithStore(
      <Routes>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/login" element={<div>Login Page</div>} />
      </Routes>,
      authenticatedState,
      ['/dashboard'],
    );

    await userEvent.click(screen.getByRole('button', { name: 'Logout' }));

    expect(screen.getByText('Login Page')).toBeInTheDocument();
  });
});
