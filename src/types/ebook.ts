export interface Ebook {
  id: number;
  titulo: string;
  descripcion: string;
  destino: string;
  precio: number;
  imagen: string;
}

export interface CartItem {
  ebook: Ebook;
  cantidad: number;
}

export interface Usuario {
  nombre: string;
  email: string;
  isAdmin?: boolean;
}