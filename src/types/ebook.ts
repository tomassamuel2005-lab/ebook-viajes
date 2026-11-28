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
  rol: string; // "ROLE_ADMIN" o "ROLE_USER"
  token: string;
  isAdmin: boolean;
}

export interface Contacto {
  id: number;
  nombreCompleto: string;
  correo: string;
  mensaje: string;
  estado: 'PENDIENTE' | 'ATENDIDO';
  fechaCreacion: string;
}