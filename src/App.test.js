import { render, screen } from '@testing-library/react';
import App from './App';

test('renders welcome message', () => {
  render(<App />);

  const linkElement = screen.getByText(/bye there! welcome to react/i);

  expect(linkElement).toBeInTheDocument();
});