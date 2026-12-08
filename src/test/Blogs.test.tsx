import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { describe, it, expect } from 'vitest';
import { Blogs } from '../paginas/Blogs';
import { blogsData } from '../data/blogsData';
import '@testing-library/jest-dom/vitest';

describe('Componente Blogs', () => {
  it('muestra todos los artículos de bitácora cargados desde blogsData', () => {
    render(
      <BrowserRouter>
        <Blogs />
      </BrowserRouter>
    );

    expect(screen.getByText('Bitácora de Viajes')).toBeInTheDocument();
    blogsData.forEach((blog) => {
      expect(screen.getByText(blog.titulo)).toBeInTheDocument();
    });

    const botonesLeer = screen.getAllByText('Leer artículo');
    expect(botonesLeer.length).toBe(blogsData.length);
  });
});