import PageTransition from '../componentes/animaciones/PageTransition';
import { useApp } from '../context/useApp';
import { Link } from 'react-router-dom';

export default function Carrito() {
  const { carrito, eliminarDelCarrito, limpiarCarrito } = useApp();

  const total = carrito.reduce((acc, item) => acc + item.ebook.precio * item.cantidad, 0);

  if (carrito.length === 0) {
    return (
      <div className="container text-center mt-5">
        <h3>Tu carrito está vacío 🛒</h3>
        <p className="text-muted">Explora nuestras guías y agrega tus favoritas.</p>
        <Link to="/ebooks" className="btn btn-primary mt-3">Ver Catálogo</Link>
      </div>
    );
  }
  return (
    <PageTransition>
      <div className="container mt-5">
        <h2 className="mb-4">Tu Carrito de Compras</h2>
        <div className="table-responsive bg-white p-3 rounded shadow-sm">
          <table className="table align-middle">
            <thead>
              <tr>
                <th>Producto</th>
                <th>Precio</th>
                <th>Cantidad</th>
                <th>Subtotal</th>
                <th>Acción</th>
              </tr>
            </thead>
            <tbody>
              {carrito.map(({ ebook, cantidad }) => (
                <tr key={ebook.id}>
                  <td className="d-flex align-items-center gap-3">
                    <img src={ebook.imagen} alt={ebook.titulo} style={{ width: '50px', height: '50px', objectFit: 'cover' }} className="rounded" />
                    <span>{ebook.titulo}</span>
                  </td>
                  <td>${ebook.precio} USD</td>
                  <td>{cantidad}</td>
                  <td>${ebook.precio * cantidad} USD</td>
                  <td>
                    <button className="btn btn-sm btn-outline-danger" onClick={() => eliminarDelCarrito(ebook.id)}>
                      Quitar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="d-flex justify-content-between align-items-center mt-4">
            <button className="btn btn-outline-secondary" onClick={limpiarCarrito}>Vaciar Carrito</button>
            <h4>Total: <span className="text-success">${total} USD</span></h4>
          </div>
          <div className="text-end mt-3">
            <button className="btn btn-success btn-lg" onClick={() => { alert('¡Gracias por tu compra!'); limpiarCarrito(); }}>
              Finalizar Compra
            </button>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}