import { useState } from 'react';
import type { FormEvent } from 'react';
import { useApp } from '../context/useApp';
import CardEbook from '../componentes/moleculas/CardEbook';
import type { Ebook } from '../types/ebook';
import PageTransition from '../componentes/animaciones/PageTransition';
import { motion, AnimatePresence } from 'framer-motion';

export default function Ebooks() {
  const { ebooks, busqueda, usuario, agregarEbook, editarEbook } = useApp();
  const [mostrarForm, setMostrarForm] = useState(false);
  const [editandoId, setEditandoId] = useState<number | null>(null);

  const [titulo, setTitulo] = useState('');
  const [destino, setDestino] = useState('');
  const [precio, setPrecio] = useState<number>(0);
  const [descripcion, setDescripcion] = useState('');
  const [imagen, setImagen] = useState('');

  const ebooksFiltrados = ebooks.filter(
    (e) =>
      e.titulo.toLowerCase().includes(busqueda.toLowerCase()) ||
      e.destino.toLowerCase().includes(busqueda.toLowerCase())
  );

  const abrirFormCrear = () => {
    setEditandoId(null);
    setTitulo('');
    setDestino('');
    setPrecio(10);
    setDescripcion('');
    setImagen('/img/japon.jpg');
    setMostrarForm(true);
  };

  const abrirFormEditar = (ebook: Ebook) => {
    setEditandoId(ebook.id);
    setTitulo(ebook.titulo);
    setDestino(ebook.destino);
    setPrecio(ebook.precio);
    setDescripcion(ebook.descripcion);
    setImagen(ebook.imagen);
    setMostrarForm(true);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!titulo || !destino || !descripcion || !imagen) return;

    if (editandoId) {
      editarEbook({ id: editandoId, titulo, destino, precio, descripcion, imagen });
    } else {
      agregarEbook({ titulo, destino, precio, descripcion, imagen });
    }

    setMostrarForm(false);
  };

  return (
    <PageTransition>
      <div className="container mt-4 mb-5">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2>Catálogo de Guías de Viaje</h2>
          {usuario?.isAdmin && (
            <button className="btn btn-warning fw-bold" onClick={abrirFormCrear}>
              ➕ Crear Nuevo Ebook
            </button>
          )}
        </div>

        {/* Formulario Modal Animado */}
        <AnimatePresence>
          {mostrarForm && (
            <motion.div
              className="card p-4 mb-4 border-warning shadow-sm"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
            >
              <h4>{editandoId ? '✏️ Editar Ebook' : '✨ Nuevo Ebook'}</h4>
              <form onSubmit={handleSubmit} className="row g-3">
                <div className="col-md-6">
                  <label className="form-label">Título</label>
                  <input type="text" className="form-control" value={titulo} onChange={(e) => setTitulo(e.target.value)} required />
                </div>
                <div className="col-md-3">
                  <label className="form-label">Destino</label>
                  <input type="text" className="form-control" value={destino} onChange={(e) => setDestino(e.target.value)} required />
                </div>
                <div className="col-md-3">
                  <label className="form-label">Precio (USD)</label>
                  <input type="number" className="form-control" value={precio} onChange={(e) => setPrecio(Number(e.target.value))} required />
                </div>
                <div className="col-md-12">
                  <label className="form-label">Ruta o URL Imagen</label>
                  <input type="text" className="form-control" value={imagen} onChange={(e) => setImagen(e.target.value)} required />
                </div>
                <div className="col-md-12">
                  <label className="form-label">Descripción</label>
                  <textarea className="form-control" rows={3} value={descripcion} onChange={(e) => setDescripcion(e.target.value)} required></textarea>
                </div>
                <div className="col-12 d-flex gap-2">
                  <button type="submit" className="btn btn-success">Guardar</button>
                  <button type="button" className="btn btn-secondary" onClick={() => setMostrarForm(false)}>Cancelar</button>
                </div>
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Grid de Tarjetas Animadas */}
        {ebooksFiltrados.length === 0 ? (
          <div className="alert alert-warning text-center">
            No se encontraron ebooks que coincidan con "{busqueda}".
          </div>
        ) : (
          <motion.div className="row g-4 justify-content-center" layout>
            <AnimatePresence>
              {ebooksFiltrados.map((ebook) => (
                <motion.div
                  key={ebook.id}
                  className="col-auto"
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="position-relative">
                    <CardEbook ebook={ebook} />
                    {usuario?.isAdmin && (
                      <button
                        className="btn btn-sm btn-dark position-absolute top-0 end-0 m-2"
                        onClick={() => abrirFormEditar(ebook)}
                      >
                        ✏️ Editar
                      </button>
                    )}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </PageTransition>
  );
}