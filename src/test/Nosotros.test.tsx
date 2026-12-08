import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { describe, it, expect } from 'vitest';
import { Nosotros } from '../paginas/Nosotros';
import '@testing-library/jest-dom';

describe('Componente Nosotros', () => {
  it('renderiza correctamente el título y los pilares de Misión, Visión y Compromiso', () => {
    render(
      <BrowserRouter>
        <Nosotros />
      </BrowserRouter>
    );

    expect(screen.getByText('Sobre ViajesEbooks')).toBeInTheDocument();
    expect(screen.getByText('Misión')).toBeInTheDocument();
    expect(screen.getByText('Visión')).toBeInTheDocument();
    expect(screen.getByText('Compromiso')).toBeInTheDocument();
  });
});