import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import type { Ebook } from '../../types/ebook';
import { useApp } from '../../context/useApp';

export default function CardEbook({ ebook }: { ebook: Ebook }) {
  const { agregarAlCarrito } = useApp();

  return (
    <motion.div
      whileHover={{ y: -6, boxShadow: '0 10px 20px rgba(0,0,0,0.12)' }}
      transition={{ duration: 0.2 }}
      className="card h-100 shadow-sm"
      style={{ width: '18rem' }}
    >
      <img src={ebook.imagen} className="card-img-top" alt={ebook.titulo} style={{ height: '200px', objectFit: 'cover' }} />
      <div className="card-body d-flex flex-column justify-content-between">
        <div>
          <h5 className="card-title">{ebook.titulo}</h5>
          <p className="card-text text-muted">{ebook.destino} - ${ebook.precio} USD</p>
          <p className="card-text">{ebook.descripcion.substring(0, 70)}...</p>
        </div>
        <div className="mt-3 d-flex flex-column gap-2">
          <Link to={`/ebooks/${ebook.id}`} className="btn btn-outline-primary btn-sm w-100">
            Ver Detalle
          </Link>
          <button className="btn btn-success btn-sm w-100" onClick={() => agregarAlCarrito(ebook)}>
            🛒 Agregar al Carrito
          </button>
        </div>
      </div>
    </motion.div>
  );
}