import React from 'react';
import PageTransition from '../componentes/animaciones/PageTransition';

export const Nosotros: React.FC = () => {
  return (
    <PageTransition>
      <div className="container py-5">
        <div className="row align-items-center mb-5">
          <div className="col-md-6">
            <h1 className="fw-bold mb-3">Sobre ViajesEbooks</h1>
            <p className="lead text-muted">
              Nacimos con una misión clara: transformar la planificación de cada viaje en una experiencia accesible, práctica y libre de improvisaciones.
            </p>
            <p>
              Nuestro equipo de viajeros, fotógrafos y redactores recopila rutas verificadas, presupuestos reales y consejos culturales en guías digitales diseñadas para acompañarte en cualquier rincón del mundo, incluso sin conexión a internet.
            </p>
          </div>
          <div className="col-md-6">
            <img
              src="/img/patagonia.jpg"
              alt="Equipo ViajesEbooks"
              className="img-fluid rounded-4 shadow"
            />
          </div>
        </div>

        <div className="row g-4 text-center">
          <div className="col-md-4">
            <div className="card h-100 border-0 shadow-sm p-4">
              <div className="card-body">
                <h4 className="fw-bold text-primary">Misión</h4>
                <p className="text-muted mb-0">
                  Entregar guías de viaje digitales actualizadas, claras y listas para usar en cualquier dispositivo.
                </p>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card h-100 border-0 shadow-sm p-4">
              <div className="card-body">
                <h4 className="fw-bold text-primary">Visión</h4>
                <p className="text-muted mb-0">
                  Ser la biblioteca digital de referencia para viajeros hispanohablantes que buscan explorar el mundo de forma independiente.
                </p>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card h-100 border-0 shadow-sm p-4">
              <div className="card-body">
                <h4 className="fw-bold text-primary">Compromiso</h4>
                <p className="text-muted mb-0">
                  Turismo responsable, respeto por las culturas locales y recomendaciones 100% honestas.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </PageTransition>
  );
};