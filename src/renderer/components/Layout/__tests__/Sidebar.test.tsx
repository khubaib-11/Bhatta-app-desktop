import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { BrowserRouter } from 'react-router-dom';
import Sidebar from '../Sidebar';

// We wrap components in BrowserRouter because Sidebar usually contains Links
describe('Sidebar Component', () => {
  it('should render the correct Urdu menu items', () => {
    render(
      <BrowserRouter>
        <Sidebar />
      </BrowserRouter>,
    );

    // Check for Urdu text
    expect(screen.getByText('ڈیش بورڈ')).toBeInTheDocument(); // Dashboard
    expect(screen.getByText('ورکرز')).toBeInTheDocument(); // Workers
    expect(screen.getByText('پیداوار')).toBeInTheDocument(); // Production
  });
});
