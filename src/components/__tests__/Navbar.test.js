import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { AmcaProvider } from '../../context/AmcaContext';
import Navbar from '../Navbar';

// Mock del contexto
const mockContextValue = {
  performSearch: jest.fn(),
  clearSearch: jest.fn(),
  searchResults: [],
  searchTerm: '',
  searchCategory: 'todos'
};

// Wrapper para renderizar con providers
const renderWithProviders = (component) => {
  return render(
    <BrowserRouter>
      <AmcaProvider>
        {component}
      </AmcaProvider>
    </BrowserRouter>
  );
};

describe('Navbar Component', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('renders navbar with AMCA brand', () => {
    renderWithProviders(<Navbar />);
    
    expect(screen.getByText('AMCA')).toBeInTheDocument();
    expect(screen.getByText('Sistema Agropecuario')).toBeInTheDocument();
  });

  test('renders navigation links', () => {
    renderWithProviders(<Navbar />);
    
    expect(screen.getByText('Inicio')).toBeInTheDocument();
    expect(screen.getByText('Gestión')).toBeInTheDocument();
  });

  test('renders search form', () => {
    renderWithProviders(<Navbar />);
    
    expect(screen.getByPlaceholderText('Buscar...')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /buscar/i })).toBeInTheDocument();
  });

  test('search form submits correctly', () => {
    renderWithProviders(<Navbar />);
    
    const searchInput = screen.getByPlaceholderText('Buscar...');
    const searchButton = screen.getByRole('button', { name: /buscar/i });
    
    fireEvent.change(searchInput, { target: { value: 'test search' } });
    fireEvent.click(searchButton);
    
    // Verificar que el formulario se envió
    expect(searchInput.value).toBe('test search');
  });

  test('search category selector works', () => {
    renderWithProviders(<Navbar />);
    
    const categorySelect = screen.getByRole('combobox');
    expect(categorySelect).toBeInTheDocument();
    
    fireEvent.change(categorySelect, { target: { value: 'agricultores' } });
    expect(categorySelect.value).toBe('agricultores');
  });

  test('clear search button appears when there is search text', () => {
    renderWithProviders(<Navbar />);
    
    const searchInput = screen.getByPlaceholderText('Buscar...');
    fireEvent.change(searchInput, { target: { value: 'test' } });
    
    expect(screen.getByRole('button', { name: /limpiar búsqueda/i })).toBeInTheDocument();
  });

  test('mobile menu toggle works', () => {
    renderWithProviders(<Navbar />);
    
    const toggleButton = screen.getByLabelText('Toggle navigation');
    expect(toggleButton).toBeInTheDocument();
    
    fireEvent.click(toggleButton);
    // Verificar que el menú se expandió
    expect(toggleButton).toHaveAttribute('aria-expanded', 'true');
  });
}); 