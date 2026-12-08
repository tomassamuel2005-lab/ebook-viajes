import React, { useState, useContext } from 'react';
import { Link } from 'react-router-dom';
import { AppContext } from '../context/AppContextValue';
import PageTransition from '../componentes/animaciones/PageTransition';

interface ItemCarrito {
  id: number;
  titulo: string;
  precio: number;
  cantidad: number;
}

interface BoletaGenerada {
  id: number;
  nombreCliente: string;
  usuarioEmail: string;
  total: number;
  estado: string;
  fechaCompra: string;
  detalles: {
    tituloEbook: string;
    cantidad: number;
    precioUnitario: number;
  }[];
}

export const Checkout: React.FC = () => {
  const context = useContext(AppContext) as Record<string, unknown> | undefined;
  const carrito: ItemCarrito[] = (context?.carrito || context?.cart || []) as ItemCarrito[];
  const usuario = (context?.usuario || context?.user) as
    | { nombre?: string; email?: string; token?: string }
    | undefined;
  const vaciarCarrito = (context?.vaciarCarrito || context?.limpiarCarrito || context?.clearCart) as
    | (() => void)
    | undefined;

  const [nombreCliente, setNombreCliente] = useState(usuario?.nombre || '');
  const [emailCliente, setEmailCliente] = useState(usuario?.email || '');
  const [metodoPago, setMetodoPago] = useState('WebPay / Débito');
  const [procesando, setProcesando] = useState(false);
  const [errorCompra, setErrorCompra] = useState<string | null>(null);
  const [boleta, setBoleta] = useState<BoletaGenerada | null>(null);

  const total = carrito.reduce(
    (acc: number, item: ItemCarrito) => acc + item.precio * item.cantidad,
    0
  );

  const handleConfirmarCompra = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorCompra(null);

    if (!nombreCliente.trim() || !emailCliente.trim()) {
      setErrorCompra('Por favor completa tu nombre y correo electrónico para emitir la boleta.');
      return;
    }

    setProcesando(true);
    try {
      const payload = {
        usuarioEmail: emailCliente,
        nombreCliente: nombreCliente,
        total: total,
        estado: 'PAGADA',
        detalles: carrito.map((item: ItemCarrito) => ({
          ebookId: item.id,
          tituloEbook: item.titulo,
          cantidad: item.cantidad,
          precioUnitario: item.precio,
        })),
      };

      const respuesta = await fetch('http://localhost:8082/api/ordenes', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(usuario?.token ? { Authorization: `Bearer ${usuario.token}` } : {}),
        },
        body: JSON.stringify(payload),
      });

      if (!respuesta.ok) {
        throw new Error(`Error del servidor (${respuesta.status}) al procesar el pago.`);
      }

      const ordenCreada: BoletaGenerada = await respuesta.json();
      setBoleta(ordenCreada);
      if (vaciarCarrito) {
        vaciarCarrito();
      }
    } catch (err) {
      setErrorCompra(
        err instanceof Error
          ? err.message
          : 'No se pudo conectar con el servidor de pagos. Verifica que el backend esté activo.'
      );
    } finally {
      setProcesando(false);
    }
  };

  if (boleta) {
    return (
      <PageTransition>
        <div className="container py-5" style={{ maxWidth: '720px' }}>
          <div className="alert alert-success text-center shadow-sm" role="alert">
            <h3 className="fw-bold mb-1">¡Compra realizada con éxito!</h3>
            <p className="mb-0">Tus guías digitales ya están listas y tu boleta fue registrada en el sistema.</p>
          </div>

          <div className="card shadow border-0 p-4 mt-4">
            <div className="d-flex justify-content-between align-items-center border-bottom pb-3 mb-3">
              <div>
                <h4 className="fw-bold mb-0">BOLETA ELECTRÓNICA</h4>
                <small className="text-muted">ViajesEbooks SpA</small>
              </div>
              <div className="text-end">
                <span className="badge bg-success fs-6">N° {String(boleta.id).padStart(6, '0')}</span>
                <div className="small text-muted mt-1">Estado: {boleta.estado}</div>
              </div>
            </div>

            <div className="row mb-3">
              <div className="col-sm-6">
                <strong>Cliente:</strong> {boleta.nombreCliente}
              </div>
              <div className="col-sm-6">
                <strong>Correo:</strong> {boleta.usuarioEmail}
              </div>
            </div>

            <table className="table table-bordered table-hover table-sm mt-2">
              <thead className="table-light">
                <tr>
                  <th>Ebook</th>
                  <th className="text-center">Cant.</th>
                  <th className="text-end">Precio Unit.</th>
                  <th className="text-end">Subtotal</th>
                </tr>
              </thead>
              <tbody>
                {boleta.detalles?.map((det, i) => (
                  <tr key={i}>
                    <td>{det.tituloEbook}</td>
                    <td className="text-center">{det.cantidad}</td>
                    <td className="text-end">${Number(det.precioUnitario).toFixed(2)}</td>
                    <td className="text-end">${(det.cantidad * Number(det.precioUnitario)).toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr>
                  <th colSpan={3} className="text-end">TOTAL PAGADO:</th>
                  <th className="text-end text-success fs-5">${Number(boleta.total).toFixed(2)}</th>
                </tr>
              </tfoot>
            </table>

            <div className="d-flex justify-content-between mt-4">
              <button type="button" className="btn btn-outline-secondary" onClick={() => window.print()}>
                Imprimir / Guardar PDF
              </button>
              <Link to="/ebooks" className="btn btn-primary">
                Seguir explorando ebooks
              </Link>
            </div>
          </div>
        </div>
      </PageTransition>
    );
  }

  if (carrito.length === 0) {
    return (
      <div className="container py-5 text-center">
        <h3>No tienes ebooks en tu carrito para pagar</h3>
        <Link to="/ebooks" className="btn btn-primary mt-3">
          Ir al catálogo
        </Link>
      </div>
    );
  }

  return (
    <PageTransition>
      <div className="container py-5">
        <h2 className="fw-bold mb-4">Finalizar Compra</h2>

        {errorCompra && (
          <div className="alert alert-danger alert-dismissible fade show" role="alert">
            <strong>No se pudo completar la compra:</strong> {errorCompra}
            <button type="button" className="btn-close" onClick={() => setErrorCompra(null)} aria-label="Cerrar"></button>
          </div>
        )}

        <div className="row g-4">
          <div className="col-md-7">
            <div className="card shadow-sm border-0 p-4">
              <h5 className="fw-bold mb-3">Datos de Facturación</h5>
              <form onSubmit={handleConfirmarCompra}>
                <div className="mb-3">
                  <label className="form-label">Nombre completo</label>
                  <input
                    type="text"
                    className="form-control"
                    value={nombreCliente}
                    onChange={(e) => setNombreCliente(e.target.value)}
                    placeholder="Ej: Juan Pérez"
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Correo electrónico (para envío de descarga)</label>
                  <input
                    type="email"
                    className="form-control"
                    value={emailCliente}
                    onChange={(e) => setEmailCliente(e.target.value)}
                    placeholder="correo@ejemplo.com"
                    required
                  />
                </div>

                <div className="mb-4">
                  <label className="form-label">Medio de pago</label>
                  <select
                    className="form-select"
                    value={metodoPago}
                    onChange={(e) => setMetodoPago(e.target.value)}
                  >
                    <option value="WebPay / Débito">WebPay Plus (Débito / Crédito)</option>
                    <option value="Transferencia">Transferencia Bancaria</option>
                    <option value="PayPal">PayPal Internacional</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="btn btn-success btn-lg w-100 fw-bold"
                  disabled={procesando}
                >
                  {procesando ? 'Procesando pago...' : `Pagar $${total.toFixed(2)} y generar boleta`}
                </button>
              </form>
            </div>
          </div>

          <div className="col-md-5">
            <div className="card shadow-sm border-0 p-4 bg-light">
              <h5 className="fw-bold mb-3">Resumen del Pedido</h5>
              {carrito.map((item: ItemCarrito) => (
                <div key={item.id} className="d-flex justify-content-between mb-2">
                  <span>{item.titulo} (x{item.cantidad})</span>
                  <strong>${(item.precio * item.cantidad).toFixed(2)}</strong>
                </div>
              ))}
              <hr />
              <div className="d-flex justify-content-between fs-5 fw-bold">
                <span>Total a pagar:</span>
                <span className="text-primary">${total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </PageTransition>
  );
};

export default Checkout;