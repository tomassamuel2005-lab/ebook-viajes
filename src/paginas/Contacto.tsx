import { useState } from 'react';
import type { FormEvent } from 'react';
import Boton from '../componentes/atomos/Boton';

export default function Contacto() {
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [mensaje, setMensaje] = useState('');
  const [error, setError] = useState('');
  const [exito, setExito] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!nombre.trim() || !email.trim() || !mensaje.trim()) {
      setError('Todos los campos son obligatorios.');
      setExito(false);
      return;
    }
    if (!email.includes('@')) {
      setError('Ingresa un correo electrónico válido.');
      setExito(false);
      return;
    }

    setError('');
    setExito(true);
    setNombre('');
    setEmail('');
    setMensaje('');
  };

  return (
    <div className="container mt-5 col-md-6">
      <h2 className="text-center mb-4">Contacto y Consultas</h2>
      {error && <div className="alert alert-danger">{error}</div>}
      {exito && <div className="alert alert-success">¡Mensaje enviado con éxito!</div>}

      <form onSubmit={handleSubmit} className="card p-4 shadow-sm">
        <div className="mb-3">
          <label className="form-label">Nombre Completo</label>
          <input 
            type="text" 
            className="form-control" 
            value={nombre} 
            onChange={(e) => setNombre(e.target.value)} 
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Correo Electrónico</label>
          <input 
            type="email" 
            className="form-control" 
            value={email} 
            onChange={(e) => setEmail(e.target.value)} 
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Mensaje</label>
          <textarea 
            className="form-control" 
            rows={4} 
            value={mensaje} 
            onChange={(e) => setMensaje(e.target.value)}
          ></textarea>
        </div>
        <Boton texto="Enviar Mensaje" type="submit" variant="primary" />
      </form>
    </div>
  );
}