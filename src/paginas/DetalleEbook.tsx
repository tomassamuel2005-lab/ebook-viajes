import { useParams, Link } from 'react-router-dom';
import { useApp } from '../context/useApp';
import Boton from '../componentes/atomos/Boton';
import PageTransition from '../componentes/animaciones/PageTransition';

export default function DetalleEbook() {
  const { id } = useParams<{ id: string }>();
  const { ebooks, agregarAlCarrito } = useApp();

  const ebook = ebooks.find((e) => e.id === Number(id));

  if (!ebook) {
    return (
      <div className="container mt-5 text-center">
        <h3>Ebook no encontrado</h3>
        <Link to="/ebooks">
          <Boton texto="Volver al Catálogo" />
        </Link>
      </div>
    );
  }
<PageTransition>
    return (
      <div className="container mt-5">
        <div className="row bg-white p-4 rounded shadow-sm align-items-center">
          <div className="col-md-5">
            <img src={ebook.imagen} alt={ebook.titulo} className="img-fluid rounded shadow-sm" style={{ maxHeight: '400px', objectFit: 'cover', width: '100%' }} />
          </div>
          <div className="col-md-7">
            <h2>{ebook.titulo}</h2>
            <span className="badge bg-secondary mb-2">{ebook.destino}</span>
            <h4 className="text-primary my-3">Precio: ${ebook.precio} USD</h4>
            <p className="lead">{ebook.descripcion}</p>
            
            <div className="mt-4 d-flex gap-3">
              <Link to="/ebooks">
                <Boton texto="Regresar a Ebooks" variant="outline-secondary" />
              </Link>
              {/* BOTÓN CORREGIDO */}
              <button className="btn btn-success" onClick={() => agregarAlCarrito(ebook)}>
                🛒 Comprar Ebook
              </button>
            </div>
          </div>
        </div>
      </div>
    );
</PageTransition>
}