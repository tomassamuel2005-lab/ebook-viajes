import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '../../context/useApp';

export default function Navbar() {
  const { carrito, usuario, logout, busqueda, setBusqueda } = useApp();
  const navigate = useNavigate();

  const totalItems = carrito.reduce((acc, item) => acc + item.cantidad, 0);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setBusqueda(e.target.value);
    if (window.location.pathname !== '/ebooks') {
      navigate('/ebooks');
    }
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark sticky-top shadow-sm">
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/">📚 ViajesEbooks</Link>

        <div className="d-flex mx-auto col-12 col-lg-4 my-2 my-lg-0">
          <input
            type="search"
            className="form-control me-2"
            placeholder="Buscar por título o destino..."
            value={busqueda}
            onChange={handleSearchChange}
          />
        </div>

        <div className="navbar-nav ms-auto align-items-center">
          <Link className="nav-link text-white me-2" to="/">Inicio</Link>
          <Link className="nav-link text-white me-2" to="/ebooks">Ebooks</Link>
          <Link className="nav-link text-white me-2" to="/contacto">Contacto</Link>
          <Link className="nav-link" to="/nosotros">Nosotros</Link>
          <Link className="nav-link" to="/blogs">Blogs</Link>
          {usuario?.isAdmin && (
            <Link className="nav-link text-warning fw-semibold me-2" to="/mensajes">Mensajes</Link>
          )}

          <Link className="btn btn-outline-light me-3 position-relative" to="/carrito">
            🛒 Carrito
            <AnimatePresence>
              {totalItems > 0 && (
                <motion.span
                  key={totalItems}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1.2 }}
                  transition={{ type: 'spring', stiffness: 500, damping: 15 }}
                  className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
                >
                  {totalItems}
                </motion.span>
              )}
            </AnimatePresence>
          </Link>

          {usuario ? (
            <div className="d-flex align-items-center gap-2">
              <span className="text-light">
                {usuario.isAdmin && <span className="badge bg-warning text-dark me-1">Admin</span>}
                <strong>{usuario.nombre}</strong>
              </span>
              <button className="btn btn-sm btn-outline-danger" onClick={logout}>Salir</button>
            </div>
          ) : (
            <Link className="btn btn-sm btn-primary" to="/login">Iniciar Sesión</Link>
          )}
        </div>
      </div>
    </nav>
  );
}