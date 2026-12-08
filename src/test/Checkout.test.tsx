import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { Checkout } from '../paginas/Checkout';
import { AppContext } from '../context/AppContextValue';

describe('Componente Checkout', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('muestra mensaje de carrito vacío cuando no hay productos', () => {
    render(
      <AppContext.Provider value={{ carrito: [] } as never}>
        <BrowserRouter>
          <Checkout />
        </BrowserRouter>
      </AppContext.Provider>
    );

    expect(screen.getByText('No tienes ebooks en tu carrito para pagar')).toBeInTheDocument();
  });

  it('calcula y muestra el total correcto cuando existen ebooks en el carrito', () => {
    const carritoMock = [
      { id: 1, titulo: 'Guía Mochilera por Japón', precio: 15, cantidad: 2 },
      { id: 2, titulo: 'Rutas Secretas de Italia', precio: 12, cantidad: 1 },
    ];

    render(
      <AppContext.Provider value={{ carrito: carritoMock } as never}>
        <BrowserRouter>
          <Checkout />
        </BrowserRouter>
      </AppContext.Provider>
    );

    expect(screen.getByText('Finalizar Compra')).toBeInTheDocument();
    expect(screen.getByText('$42.00')).toBeInTheDocument();
  });

  it('simula el envío del formulario, vacía el carrito y muestra la Boleta Electrónica', async () => {
    const vaciarCarritoMock = vi.fn();
    const carritoMock = [
      { id: 1, titulo: 'Guía Mochilera por Japón', precio: 15, cantidad: 1 },
    ];

    globalThis.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        id: 7,
        nombreCliente: 'Carlos Viajero',
        usuarioEmail: 'carlos@viajes.cl',
        total: 15,
        estado: 'PAGADA',
        fechaCompra: '2026-12-08T15:00:00',
        detalles: [
          { tituloEbook: 'Guía Mochilera por Japón', cantidad: 1, precioUnitario: 15 },
        ],
      }),
    } as Response);

    render(
      <AppContext.Provider
        value={{
          carrito: carritoMock,
          vaciarCarrito: vaciarCarritoMock,
          limpiarCarrito: vaciarCarritoMock,
          clearCart: vaciarCarritoMock,
        } as never}
      >
        <BrowserRouter>
          <Checkout />
        </BrowserRouter>
      </AppContext.Provider>
    );

    fireEvent.change(screen.getByPlaceholderText('Ej: Juan Pérez'), {
      target: { value: 'Carlos Viajero' },
    });
    fireEvent.change(screen.getByPlaceholderText('correo@ejemplo.com'), {
      target: { value: 'carlos@viajes.cl' },
    });

    fireEvent.click(screen.getByRole('button', { name: /Pagar \$15\.00/i }));

    await waitFor(() => {
      expect(screen.getByText('¡Compra realizada con éxito!')).toBeInTheDocument();
      expect(screen.getByText('BOLETA ELECTRÓNICA')).toBeInTheDocument();
      expect(screen.getByText('N° 000007')).toBeInTheDocument();
    });

    expect(vaciarCarritoMock).toHaveBeenCalledTimes(1);
  });

  it('muestra alerta de error si el servidor rechaza o falla al procesar el pago', async () => {
    const carritoMock = [
      { id: 1, titulo: 'Guía Mochilera por Japón', precio: 15, cantidad: 1 },
    ];

    globalThis.fetch = vi.fn().mockResolvedValue({
      ok: false,
      status: 500,
    } as Response);

    render(
      <AppContext.Provider value={{ carrito: carritoMock } as never}>
        <BrowserRouter>
          <Checkout />
        </BrowserRouter>
      </AppContext.Provider>
    );

    fireEvent.change(screen.getByPlaceholderText('Ej: Juan Pérez'), {
      target: { value: 'Carlos Viajero' },
    });
    fireEvent.change(screen.getByPlaceholderText('correo@ejemplo.com'), {
      target: { value: 'carlos@viajes.cl' },
    });

    fireEvent.click(screen.getByRole('button', { name: /Pagar \$15\.00/i }));

    await waitFor(() => {
      expect(screen.getByText(/No se pudo completar la compra:/i)).toBeInTheDocument();
    });
  });
});