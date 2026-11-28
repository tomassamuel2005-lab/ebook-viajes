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
  const [cargando, setCargando] = useState(false);

  const { loginApi, registroApi } = useApp();
  const navigate = useNavigate();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (isRegistro && !nombre.trim()) {
      setError('Por favor ingresa tu nombre completo.');
      return;
    }
    if (!email.includes('@') || password.length < 6) {
      setError('Ingresa un correo válido y una contraseña de al menos 6 caracteres.');
      return;
    }

    try {
      setCargando(true);
      if (isRegistro) {
        await registroApi(nombre.trim(), email.trim(), password);
      } else {
        await loginApi(email.trim(), password);
      }
      navigate('/ebooks');
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('Error al conectar con el servidor');
      }
    } finally {
      setCargando(false);
    }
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
                <input
                  type="text"
                  className="form-control"
                  value={nombre}
                  onChange={(e) => setNombre(e.target.value)}
                />
              </div>
            )}
            <div className="mb-3">
              <label className="form-label">Correo Electrónico</label>
              <input
                type="email"
                className="form-control"
                placeholder="admin@admin.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="mb-3">
              <label className="form-label">Contraseña</label>
              <input
                type="password"
                className="form-control"
                placeholder="******"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            <button type="submit" className="btn btn-primary w-100 mb-3" disabled={cargando}>
              {cargando ? 'Procesando...' : isRegistro ? 'Registrarse' : 'Ingresar'}
            </button>
          </form>

          <div className="text-center">
            <button
              className="btn btn-link"
              onClick={() => {
                setIsRegistro(!isRegistro);
                setError('');
              }}
            >
              {isRegistro ? '¿Ya tienes cuenta? Inicia sesión' : '¿No tienes cuenta? Regístrate aquí'}
            </button>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}