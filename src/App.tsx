import { Routes, Route } from 'react-router-dom';
import Navbar from './componentes/organismos/NavBar';
import Inicio from './paginas/Inicio';
import Ebooks from './paginas/Ebooks';
import DetalleEbook from './paginas/DetalleEbook';
import ListadoContactos from './paginas/ListadoContactos';
import Contacto from './paginas/Contacto';
import Carrito from './paginas/Carrito';
import Login from './paginas/Login';
import { Blogs } from './paginas/Blogs';
import { Nosotros } from './paginas/Nosotros';
import { DetalleBlog } from './paginas/DetalleBlog';
import { Checkout } from './paginas/Checkout';

export default function App() {
  return (
    <div className="bg-light min-vh-100">
      <Navbar />
      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/ebooks" element={<Ebooks />} />
        <Route path="/ebooks/:id" element={<DetalleEbook />} />
        <Route path="/contacto" element={<Contacto />} />
        <Route path="/mensajes" element={<ListadoContactos />} />
        <Route path="/carrito" element={<Carrito />} />
        <Route path="/login" element={<Login />} />
        <Route path="/nosotros" element={<Nosotros/>} />
        <Route path="/blogs" element={<Blogs/>} />
        <Route path="/blogs/:id" element={<DetalleBlog/>} />
        <Route path="/checkout" element={<Checkout/>} />
      </Routes>
    </div>
  );
}