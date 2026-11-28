import { createContext } from 'react';
import type { Ebook, CartItem, Usuario } from '../types/ebook';

export interface AppContextType {
  ebooks: Ebook[];
  cargandoEbooks: boolean;
  recargarEbooks: () => Promise<void>;
  agregarEbook: (nuevo: Omit<Ebook, 'id'>) => Promise<void>;
  editarEbook: (ebookEditado: Ebook) => Promise<void>;
  eliminarEbook: (id: number) => Promise<void>;
  carrito: CartItem[];
  agregarAlCarrito: (ebook: Ebook) => void;
  eliminarDelCarrito: (id: number) => void;
  limpiarCarrito: () => void;
  usuario: Usuario | null;
  loginApi: (email: string, password: string) => Promise<void>;
  registroApi: (nombre: string, email: string, password: string) => Promise<void>;
  logout: () => void;
  busqueda: string;
  setBusqueda: (texto: string) => void;
}

export const AppContext = createContext<AppContextType | undefined>(undefined);
