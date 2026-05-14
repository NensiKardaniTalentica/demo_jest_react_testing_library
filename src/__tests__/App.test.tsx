import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../App';
import { renderWithStore } from '../__mocks__/renderUtils';
import { mockUser } from '../__mocks__/userData';

// Replace BrowserRouter with a passthrough so renderWithStore's MemoryRouter is the only router
jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  BrowserRouter: ({ children }: { children: React.ReactNode }) => <>{children}</>,
}));

describe('App', () => {
  it('login → dashboard navigation', async () => {
    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve(mockUser),
    });

    renderWithStore(<App />, {}, ['/login']);

    await userEvent.type(screen.getByLabelText('Username'), 'emilys');
    await userEvent.type(screen.getByLabelText('Password'), 'emilyspassword');
    await userEvent.click(screen.getByRole('button', { name: 'Login' }));

    expect(await screen.findByText('Emily Johnson')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Logout' })).toBeInTheDocument();
  });

  it('logout → login navigation', async () => {
    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve(mockUser),
    });

    renderWithStore(<App />, {}, ['/login']);

    // Log in first
    await userEvent.type(screen.getByLabelText('Username'), 'emilys');
    await userEvent.type(screen.getByLabelText('Password'), 'emilyspassword');
    await userEvent.click(screen.getByRole('button', { name: 'Login' }));
    expect(await screen.findByRole('button', { name: 'Logout' })).toBeInTheDocument();

    // Then log out
    await userEvent.click(screen.getByRole('button', { name: 'Logout' }));
    expect(await screen.findByRole('button', { name: 'Login' })).toBeInTheDocument();
  });
});
