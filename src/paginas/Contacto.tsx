import { useState } from 'react';
import type { FormEvent } from 'react';
import Boton from '../componentes/atomos/Boton';
import PageTransition from '../componentes/animaciones/PageTransition';

export default function Contacto() {
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [mensaje, setMensaje] = useState('');
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState('');
  const [exito, setExito] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (enviando) return;

    if (!nombre.trim() || !email.trim() || !mensaje.trim()) {
      setError('Todos los campos son obligatorios.');
      setExito(false);
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Ingresa un correo electrónico válido.');
      setExito(false);
      return;
    }

    setError('');
    setEnviando(true);

    try {
      const respuesta = await fetch('http://localhost:8082/api/contactos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nombreCompleto: nombre.trim(),
          correo: email.trim(),
          mensaje: mensaje.trim(),
        }),
      });

      if (!respuesta.ok) {
        throw new Error(`Error HTTP ${respuesta.status}`);
      }

      setExito(true);
      setNombre('');
      setEmail('');
      setMensaje('');
    } catch (err) {
      console.error('Error al enviar contacto:', err);
      setError('No se pudo enviar el mensaje al servidor. Intente nuevamente.');
      setExito(false);
    } finally {
      setEnviando(false);
    }
  };

  return (
    <PageTransition>
      <div className="container mt-5 col-md-6">
        <h2 className="text-center mb-4">Contacto y Consultas</h2>
        {error && <div className="alert alert-danger">{error}</div>}
        {exito && <div className="alert alert-success">¡Mensaje guardado correctamente en la base de datos!</div>}

        <form onSubmit={handleSubmit} className="card p-4 shadow-sm">
          <div className="mb-3">
            <label className="form-label">Nombre Completo</label>
            <input type="text" className="form-control" value={nombre} onChange={(e) => setNombre(e.target.value)} />
          </div>
          <div className="mb-3">
            <label className="form-label">Correo Electrónico</label>
            <input type="email" className="form-control" value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          <div className="mb-3">
            <label className="form-label">Mensaje</label>
            <textarea className="form-control" rows={4} value={mensaje} onChange={(e) => setMensaje(e.target.value)}></textarea>
          </div>
          <Boton texto={enviando ? 'Enviando...' : 'Enviar Mensaje'} type="submit" variant="primary" />
        </form>
      </div>
    </PageTransition>
  );
}