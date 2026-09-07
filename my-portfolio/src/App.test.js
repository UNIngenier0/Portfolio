import { render, screen } from '@testing-library/react';
import App from './App';

test('renderiza el nombre en el hero', () => {
  render(<App />);
  expect(screen.getAllByText(/Daniel Rodriguez/i).length).toBeGreaterThan(0);
});

test('muestra la seccion de proyectos', () => {
  render(<App />);
  expect(document.querySelector('#projects')).toBeInTheDocument();
});
