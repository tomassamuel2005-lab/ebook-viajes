import { useEffect, useState } from 'react';
import { useApp } from '../context/useApp';
import type { Contacto } from '../types/ebook';
import PageTransition from '../componentes/animaciones/PageTransition';

export default function ListadoContactos() {
  const { usuario } = useApp();
  const [contactos, setContactos] = useState<Contacto[]>([]);
  const [cargando, setCargando] = useState(true);

  const cargarContactos = async () => {
    try {
      setCargando(true);
      const res = await fetch('http://localhost:8082/api/contactos', {
        headers: { Authorization: `Bearer ${usuario?.token}` },
      });
      if (!res.ok) throw new Error('Error al consultar mensajes');
      const data: Contacto[] = await res.json();
      setContactos(data);
    } catch (error) {
      console.error(error);
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    if (usuario?.isAdmin) {
      void (async () => {
        try {
          const res = await fetch('http://localhost:8082/api/contactos', {
            headers: { Authorization: `Bearer ${usuario.token}` },
          });
          if (!res.ok) throw new Error('Error al consultar mensajes');
          const data: Contacto[] = await res.json();
          setContactos(data);
        } catch (error) {
          console.error(error);
        } finally {
          setCargando(false);
        }
      })();
    }
  }, [usuario]);

  const marcarAtendido = async (id: number) => {
    try {
      const res = await fetch(`http://localhost:8082/api/contactos/${id}/atender`, {
        method: 'PUT',
        headers: { Authorization: `Bearer ${usuario?.token}` },
      });
      if (!res.ok) throw new Error('Error al actualizar estado');
      await cargarContactos();
    } catch {
      alert('No se pudo actualizar el estado del mensaje.');
    }
  };

  const eliminarContacto = async (id: number) => {
    if (!window.confirm('¿Confirmas que deseas eliminar este mensaje de contacto?')) return;
    try {
      const res = await fetch(`http://localhost:8082/api/contactos/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${usuario?.token}` },
      });
      if (!res.ok) throw new Error('Error al eliminar');
      await cargarContactos();
    } catch {
      alert('No se pudo eliminar el mensaje.');
    }
  };

  if (!usuario?.isAdmin) {
    return (
      <div className="container mt-5">
        <div className="alert alert-danger text-center">
          Acceso restringido. Inicia sesión como Administrador para ver los mensajes.
        </div>
      </div>
    );
  }

  return (
    <PageTransition>
      <div className="container mt-5 mb-5">
        <h2 className="mb-4">📩 Mensajes de Contacto Recibidos</h2>

        {cargando ? (
          <p>Cargando mensajes...</p>
        ) : contactos.length === 0 ? (
          <div className="alert alert-info">No hay mensajes registrados aún.</div>
        ) : (
          <div className="row g-3">
            {contactos.map((c) => (
              <div className="col-12" key={c.id}>
                <div className="card p-3 shadow-sm">
                  <div className="d-flex justify-content-between align-items-start">
                    <div>
                      <h5 className="mb-1">
                        {c.nombreCompleto}{' '}
                        <span className={`badge ${c.estado === 'ATENDIDO' ? 'bg-success' : 'bg-warning text-dark'}`}>
                          {c.estado}
                        </span>
                      </h5>
                      <small className="text-muted">{c.correo}</small>
                      <p className="mt-2 mb-0">{c.mensaje}</p>
                    </div>
                    <div className="d-flex gap-2">
                      {c.estado === 'PENDIENTE' && (
                        <button className="btn btn-sm btn-success" onClick={() => marcarAtendido(c.id)}>
                          ✔ Marcar Atendido
                        </button>
                      )}
                      <button className="btn btn-sm btn-outline-danger" onClick={() => eliminarContacto(c.id)}>
                        🗑️ Eliminar
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </PageTransition>
  );
}