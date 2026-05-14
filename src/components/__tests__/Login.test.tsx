import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Route, Routes } from 'react-router-dom';
import Login from '../Login';
import { renderWithStore } from '../../__mocks__/renderUtils';
import { mockUser } from '../../__mocks__/userData';

describe('Login', () => {
  it('renders login form', () => {
    renderWithStore(<Login />, {}, ['/login']);

    expect(screen.getByLabelText('Username')).toBeInTheDocument();
    expect(screen.getByLabelText('Password')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Login' })).toBeInTheDocument();
  });

  it('navigates to dashboard on successful login', async () => {
    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve(mockUser),
    });

    renderWithStore(
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<div>Dashboard Page</div>} />
      </Routes>,
      {},
      ['/login'],
    );

    await userEvent.type(screen.getByLabelText('Username'), 'emilys');
    await userEvent.type(screen.getByLabelText('Password'), 'emilyspassword');
    await userEvent.click(screen.getByRole('button', { name: 'Login' }));

    expect(await screen.findByText('Dashboard Page')).toBeInTheDocument();
  });

  it('shows error message on invalid credentials', async () => {
    global.fetch = jest.fn().mockResolvedValue({ ok: false });

    renderWithStore(<Login />, {}, ['/login']);

    await userEvent.type(screen.getByLabelText('Username'), 'wrong');
    await userEvent.type(screen.getByLabelText('Password'), 'wrong');
    await userEvent.click(screen.getByRole('button', { name: 'Login' }));

    expect(await screen.findByText('Invalid username or password.')).toBeInTheDocument();
  });
});
