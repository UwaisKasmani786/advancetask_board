import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { AuthProvider, useAuth } from '../app/context/AuthContext';

function TestComponent() {
  const { isAuthenticated, login, logout } = useAuth();
  return (
    <div>
      <div>{isAuthenticated ? 'Authenticated' : 'Not Authenticated'}</div>
      <button onClick={() => login('intern@demo.com', 'intern123', false)}>
        Login
      </button>
      <button onClick={logout}>Logout</button>
    </div>
  );
}

describe('Authentication', () => {
  it('should start as not authenticated', () => {
    render(
      <AuthProvider>
        <TestComponent />
      </AuthProvider>
    );
    expect(screen.getByText('Not Authenticated')).toBeInTheDocument();
  });

  it('should authenticate with correct credentials', async () => {
    const user = userEvent.setup();
    render(
      <AuthProvider>
        <TestComponent />
      </AuthProvider>
    );

    await user.click(screen.getByText('Login'));
    expect(screen.getByText('Authenticated')).toBeInTheDocument();
  });

  it('should logout successfully', async () => {
    const user = userEvent.setup();
    render(
      <AuthProvider>
        <TestComponent />
      </AuthProvider>
    );

    await user.click(screen.getByText('Login'));
    expect(screen.getByText('Authenticated')).toBeInTheDocument();

    await user.click(screen.getByText('Logout'));
    expect(screen.getByText('Not Authenticated')).toBeInTheDocument();
  });
});
