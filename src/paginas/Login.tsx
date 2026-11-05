import { useState } from 'react';
import type { FormEvent } from 'react';
import { useApp } from '../context/useApp';
import { useNavigate } from 'react-router-dom';
import PageTransition from '../componentes/animaciones/PageTransition';

export default function Login() {
  const [isRegistro, setIsRegistro] = useState(false);
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const { login } = useApp();
  const navigate = useNavigate();

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (isRegistro && !nombre.trim()) {
      setError('Por favor ingresa tu nombre completo.');
      return;
    }
    if (!email.includes('@') || password.length < 6) {
      setError('Ingresa un correo válido y una contraseña de al menos 6 caracteres.');
      return;
    }

    login(email, isRegistro ? nombre : email.split('@')[0]);
    navigate('/ebooks');
  };

  return (
    <PageTransition>
      <div className="container mt-5 col-md-5">
        <div className="card p-4 shadow-sm">
          <h3 className="text-center mb-4">{isRegistro ? 'Crear Cuenta' : 'Iniciar Sesión'}</h3>
          {error && <div className="alert alert-danger">{error}</div>}

          <form onSubmit={handleSubmit}>
            {isRegistro && (
              <div className="mb-3">
                <label className="form-label">Nombre Completo</label>
                <input type="text" className="form-control" value={nombre} onChange={(e) => setNombre(e.target.value)} />
              </div>
            )}
            <div className="mb-3">
              <label className="form-label">Correo Electrónico</label>
              <input type="email" className="form-control" value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>
            <div className="mb-3">
              <label className="form-label">Contraseña</label>
              <input type="password" className="form-control" value={password} onChange={(e) => setPassword(e.target.value)} />
            </div>
            <button type="submit" className="btn btn-primary w-100 mb-3">
              {isRegistro ? 'Registrarse' : 'Ingresar'}
            </button>
          </form>

          <div className="text-center">
            <button type="button" className="btn btn-link" onClick={() => { setIsRegistro(!isRegistro); setError(''); }}>
              {isRegistro ? '¿Ya tienes cuenta? Inicia sesión' : '¿No tienes cuenta? Regístrate aquí'}
            </button>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}