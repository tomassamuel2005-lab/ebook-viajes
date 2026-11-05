import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Boton from '../componentes/atomos/Boton';
import PageTransition from '../componentes/animaciones/PageTransition';

export default function Inicio() {
  return (
    <PageTransition>
      <div className="container text-center mt-5">
        <motion.div
          className="p-5 bg-white rounded-3 shadow-sm border"
          initial={{ scale: 0.95 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.4 }}
        >
          <h1 className="display-4 fw-bold text-dark">Bienvenido a ViajesEbooks 🌍</h1>
          <p className="lead mt-3 text-muted">
            Encuentra las mejores guías digitales para planificar tus aventuras alrededor del mundo.
          </p>
          <Link to="/ebooks">
            <Boton texto="Explorar Catálogo de Ebooks" variant="primary" />
          </Link>
        </motion.div>
      </div>
    </PageTransition>
  );
}