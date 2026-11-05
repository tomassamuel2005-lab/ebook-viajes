import { createContext } from 'react';
import type { Ebook, CartItem, Usuario } from '../types/ebook';

export interface AppContextType {
  ebooks: Ebook[];
  agregarEbook: (nuevo: Omit<Ebook, 'id'>) => void;
  editarEbook: (ebookEditado: Ebook) => void;
  carrito: CartItem[];
  agregarAlCarrito: (ebook: Ebook) => void;
  eliminarDelCarrito: (id: number) => void;
  limpiarCarrito: () => void;
  usuario: Usuario | null;
  login: (email: string, nombre: string) => void;
  logout: () => void;
  busqueda: string;
  setBusqueda: (texto: string) => void;
}

export const AppContext = createContext<AppContextType | undefined>(undefined);
