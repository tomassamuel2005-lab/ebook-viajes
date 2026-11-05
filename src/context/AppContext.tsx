import { useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import type { Ebook, CartItem, Usuario } from '../types/ebook';
import { ebooksData as iniciales } from '../data/ebooksData';
import { AppContext } from './AppContextValue';

function esEbook(ebook: unknown): ebook is Ebook {
  if (typeof ebook !== 'object' || ebook === null) return false;

  const candidato = ebook as Record<string, unknown>;
  return (
    typeof candidato.id === 'number' &&
    typeof candidato.titulo === 'string' &&
    typeof candidato.descripcion === 'string' &&
    typeof candidato.destino === 'string' &&
    typeof candidato.precio === 'number' &&
    typeof candidato.imagen === 'string'
  );
}

function cargarEbooks(): Ebook[] {
  const guardados = localStorage.getItem('ebooks');
  if (!guardados) return iniciales;

  let ebooksGuardados: Ebook[];
  try {
    const parsed: unknown = JSON.parse(guardados);
    if (!Array.isArray(parsed) || !parsed.every(esEbook)) {
      throw new TypeError('Los ebooks guardados tienen un formato inválido.');
    }
    ebooksGuardados = parsed;
  } catch (error) {
    console.error('No se pudieron cargar los ebooks guardados.', error);
    return iniciales;
  }

  const idsGuardados = new Set(ebooksGuardados.map((ebook) => ebook.id));
  return [
    ...ebooksGuardados,
    ...iniciales.filter((ebook) => !idsGuardados.has(ebook.id)),
  ];
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [ebooks, setEbooks] = useState<Ebook[]>(cargarEbooks);

  const [carrito, setCarrito] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('carrito');
    return saved ? JSON.parse(saved) : [];
  });

  const [usuario, setUsuario] = useState<Usuario | null>(() => {
    const saved = localStorage.getItem('usuario');
    return saved ? JSON.parse(saved) : null;
  });

  const [busqueda, setBusqueda] = useState<string>('');

  useEffect(() => {
    localStorage.setItem('ebooks', JSON.stringify(ebooks));
  }, [ebooks]);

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

  // Funciones de administración
  const agregarEbook = (nuevo: Omit<Ebook, 'id'>) => {
    const nuevoEbook: Ebook = {
      ...nuevo,
      id: Date.now(), // ID único basado en timestamp
    };
    setEbooks((prev) => [nuevoEbook, ...prev]);
  };

  const editarEbook = (ebookEditado: Ebook) => {
    setEbooks((prev) =>
      prev.map((item) => (item.id === ebookEditado.id ? ebookEditado : item))
    );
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

  // Login
  const login = (email: string, nombre: string) => {
    const isAdmin = email.toLowerCase() === 'admin@admin.com';
    setUsuario({
      email,
      nombre: isAdmin ? 'Administrador' : nombre,
      isAdmin,
    });
  };

  const logout = () => setUsuario(null);

  return (
    <AppContext.Provider
      value={{
        ebooks,
        agregarEbook,
        editarEbook,
        carrito,
        agregarAlCarrito,
        eliminarDelCarrito,
        limpiarCarrito,
        usuario,
        login,
        logout,
        busqueda,
        setBusqueda,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}