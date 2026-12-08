import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { blogsData } from '../data/blogsData';
import PageTransition from '../componentes/animaciones/PageTransition';

export const DetalleBlog: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const blog = blogsData.find((b) => b.id === Number(id));

  if (!blog) {
    return (
      <div className="container py-5 text-center">
        <h2>Artículo no encontrado</h2>
        <Link to="/blogs" className="btn btn-primary mt-3">
          Volver al Blog
        </Link>
      </div>
    );
  }

  return (
    <PageTransition>
      <div className="container py-5" style={{ maxWidth: '820px' }}>
        <Link to="/blogs" className="text-decoration-none d-inline-block mb-3">
          &larr; Volver a Bitácora de Viajes
        </Link>
        <div className="mb-2">
          <span className="badge bg-info text-dark me-2">{blog.categoria}</span>
          <span className="text-muted">{blog.fecha}</span>
        </div>
        <h1 className="fw-bold mb-3">{blog.titulo}</h1>
        <p className="text-secondary fw-semibold mb-4">Por {blog.autor}</p>

        <img
          src={blog.imagen}
          alt={blog.titulo}
          className="img-fluid rounded-4 shadow-sm mb-4 w-100"
          style={{ maxHeight: '420px', objectFit: 'cover' }}
        />

        <div className="fs-5 lh-lg">
          {blog.contenido.map((parrafo, idx) => (
            <p key={idx} className="mb-4">{parrafo}</p>
          ))}
        </div>
      </div>
    </PageTransition>
  );
};