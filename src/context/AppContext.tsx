import { useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import type { Ebook, CartItem, Usuario } from '../types/ebook';
import { AppContext } from './AppContextValue';

const API_URL = 'http://localhost:8082/api';

export function AppProvider({ children }: { children: ReactNode }) {
  const [ebooks, setEbooks] = useState<Ebook[]>([]);
  const [cargandoEbooks, setCargandoEbooks] = useState<boolean>(true);

  const [carrito, setCarrito] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('carrito');
    return saved ? JSON.parse(saved) : [];
  });

  // Persistencia segura de sesión y token JWT al recargar
  const [usuario, setUsuario] = useState<Usuario | null>(() => {
    const saved = localStorage.getItem('usuario');
    return saved ? JSON.parse(saved) : null;
  });

  const [busqueda, setBusqueda] = useState<string>('');

  // Cargar Ebooks desde Spring Boot -> MySQL
  const recargarEbooks = async () => {
    try {
      setCargandoEbooks(true);
      const res = await fetch(`${API_URL}/ebooks`);
      if (!res.ok) throw new Error('Error al obtener el catálogo');
      const data: Ebook[] = await res.json();
      setEbooks(data);
    } catch (error) {
      console.error('Error cargando ebooks:', error);
    } finally {
      setCargandoEbooks(false);
    }
  };

  useEffect(() => {
    // Initial data load is intentionally triggered once when the provider mounts.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    recargarEbooks();
  }, []);

  useEffect(() => {
    localStorage.setItem('carrito', JSON.stringify(carrito));
  }, [carrito]);

  useEffect(() => {
    if (usuario) {
      localStorage.setItem('usuario', JSON.stringify(usuario));
    } else {
      localStorage.removeItem('usuario');
    }
  }, [usuario]);

  // CRUD Ebooks protegido con Token JWT (Solo ROLE_ADMIN)
  const agregarEbook = async (nuevo: Omit<Ebook, 'id'>) => {
    const res = await fetch(`${API_URL}/ebooks`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${usuario?.token}`,
      },
      body: JSON.stringify(nuevo),
    });
    if (!res.ok) throw new Error('No autorizado o error al crear el ebook');
    await recargarEbooks();
  };

  const editarEbook = async (ebookEditado: Ebook) => {
    const res = await fetch(`${API_URL}/ebooks/${ebookEditado.id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${usuario?.token}`,
      },
      body: JSON.stringify(ebookEditado),
    });
    if (!res.ok) throw new Error('No autorizado o error al editar el ebook');
    await recargarEbooks();
  };

  const eliminarEbook = async (id: number) => {
    const res = await fetch(`${API_URL}/ebooks/${id}`, {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${usuario?.token}`,
      },
    });
    if (!res.ok) throw new Error('No autorizado o error al eliminar el ebook');
    await recargarEbooks();
  };

  // Carrito
  const agregarAlCarrito = (ebook: Ebook) => {
    setCarrito((prev) => {
      const existe = prev.find((item) => item.ebook.id === ebook.id);
      if (existe) {
        return prev.map((item) =>
          item.ebook.id === ebook.id ? { ...item, cantidad: item.cantidad + 1 } : item
        );
      }
      return [...prev, { ebook, cantidad: 1 }];
    });
  };

  const eliminarDelCarrito = (id: number) => {
    setCarrito((prev) => prev.filter((item) => item.ebook.id !== id));
  };

  const limpiarCarrito = () => setCarrito([]);

  // Autenticación contra Spring Security + JWT
  const loginApi = async (email: string, password: string) => {
    const res = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Credenciales incorrectas');

    setUsuario({
      nombre: data.nombre,
      email: data.email,
      rol: data.rol,
      token: data.token,
      isAdmin: data.rol === 'ROLE_ADMIN',
    });
  };

  const registroApi = async (nombre: string, email: string, password: string) => {
    const res = await fetch(`${API_URL}/auth/registro`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nombre, email, password }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Error al registrar usuario');

    setUsuario({
      nombre: data.nombre,
      email: data.email,
      rol: data.rol,
      token: data.token,
      isAdmin: data.rol === 'ROLE_ADMIN',
    });
  };

  const logout = () => setUsuario(null);

  return (
    <AppContext.Provider
      value={{
        ebooks,
        cargandoEbooks,
        recargarEbooks,
        agregarEbook,
        editarEbook,
        eliminarEbook,
        carrito,
        agregarAlCarrito,
        eliminarDelCarrito,
        limpiarCarrito,
        usuario,
        loginApi,
        registroApi,
        logout,
        busqueda,
        setBusqueda,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}