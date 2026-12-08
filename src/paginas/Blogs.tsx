import React from 'react';
import { Link } from 'react-router-dom';
import { blogsData } from '../data/blogsData';
import PageTransition from '../componentes/animaciones/PageTransition';

export const Blogs: React.FC = () => {
  return (
    <PageTransition>
      <div className="container py-5">
        <div className="text-center mb-5">
          <h1 className="fw-bold">Bitácora de Viajes</h1>
          <p className="text-muted">Crónicas, consejos prácticos y rutas recomendadas por nuestro equipo</p>
        </div>

        <div className="row g-4">
          {blogsData.map((blog) => (
            <div className="col-md-6" key={blog.id}>
              <div className="card h-100 shadow-sm border-0 overflow-hidden">
                <img
                  src={blog.imagen}
                  alt={blog.titulo}
                  className="card-img-top"
                  style={{ height: '260px', objectFit: 'cover' }}
                />
                <div className="card-body d-flex flex-column p-4">
                  <div className="mb-2">
                    <span className="badge bg-info text-dark me-2">{blog.categoria}</span>
                    <small className="text-muted">{blog.fecha}</small>
                  </div>
                  <h4 className="card-title fw-bold mb-3">{blog.titulo}</h4>
                  <p className="card-text text-muted flex-grow-1">{blog.resumen}</p>
                  <div className="d-flex justify-content-between align-items-center mt-3 pt-3 border-top">
                    <small className="text-secondary">{blog.autor}</small>
                    <Link to={`/blogs/${blog.id}`} className="btn btn-primary btn-sm">
                      Leer artículo
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </PageTransition>
  );
};