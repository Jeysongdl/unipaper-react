import React from 'react';
import { Link } from 'react-router-dom';

// Paso de "children" de componente Padre a Hijo.
// MainLayout recibe las páginas (Home, Catalog, etc.) y las inyecta en la etiqueta <main>.
export default function MainLayout({ children }) {
  return (
    // Uso de sintaxis JSX (mezcla de HTML y JavaScript en clases como className)
    <div className="d-flex flex-column min-vh-100" style={{ backgroundColor: '#f8f9fa' }}>
      {/* HEADER y NAVBAR Personalizados*/}
      <nav className="navbar navbar-expand-lg navbar-dark sticky-top d-print-none" style={{ backgroundColor: '#2c3e50' }}>
        <div className="container">
          {/* Elementos estáticos (imágenes) llamadas desde la carpeta public */}
          <Link className="navbar-brand d-flex align-items-center" to="/">
            <img src="/images/UniPaper_logo.png" alt="Logo" width="40" height="40" className="me-2 rounded" />
            <span style={{ fontWeight: 'bold', letterSpacing: '1px' }}>UniPaper</span>
          </Link>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto align-items-center">
              <li className="nav-item"><Link className="nav-link" to="/">Inicio</Link></li>
              <li className="nav-item"><Link className="nav-link" to="/catalogo">Catálogo</Link></li>
              <li className="nav-item"><Link className="nav-link" to="/blog">Blog</Link></li>
              <li className="nav-item"><Link className="nav-link" to="/faq">FAQ</Link></li>
              <li className="nav-item"><Link className="nav-link" to="/contacto">Contacto</Link></li>
              <li className="nav-item ms-3">
                <Link to="/carrito" className="btn fw-bold shadow-sm" style={{ backgroundColor: '#00A86B', color: 'white' }}>
                  🛒 Mi Carrito
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* CONTENIDO PRINCIPAL */}
      {/* Aquí se renderiza el contenido dinámico (El componente Hijo) */}
      <main className="flex-grow-1">
        {children}
      </main>

      {/* FOOTER */}
      <footer className="bg-dark text-white text-center p-4 mt-auto d-print-none">
        <div className="container">
          <p className="fs-5 fw-bold mb-3">UniPaper <span style={{ color: '#00A86B' }}>- Tu papelería en tu bolsillo</span></p>
          <div className="row text-start">
            <div className="col-md-4 mb-3">
              <h5 style={{ color: '#00A86B' }}>Enlaces Rápidos</h5>
              <ul className="list-unstyled">
                <li><Link to="/" className="text-white text-decoration-none">Inicio</Link></li>
                <li><Link to="/catalogo" className="text-white text-decoration-none">Catálogo Completo</Link></li>
                <li><Link to="/carrito" className="text-white text-decoration-none">Carrito de Compras</Link></li>
                <li><Link to="/faq" className="text-white text-decoration-none">Preguntas Frecuentes</Link></li>
              </ul>
            </div>
            <div className="col-md-4 mb-3">
              <h5 style={{ color: '#00A86B' }}>Contacto</h5>
              <ul className="list-unstyled">
                <li>📍 UNPHU, Santo Domingo</li>
                <li>📧 contacto@unipaper.edu.do</li>
                <li>📞 +1 (809) 555-0199</li>
              </ul>
            </div>
            <div className="col-md-4 mb-3">
              <h5 style={{ color: '#00A86B' }}>Horario</h5>
              <ul className="list-unstyled">
                <li>Lunes a Viernes: 9:00 a.m - 7:00 p.m</li>
                <li>Sábados: 9:00 a.m - 5:00 p.m</li>
              </ul>
            </div>
          </div>
          <hr className="border-secondary" />
          <p className="mb-0 text-secondary">© 2026 UniPaper - Programacion Web 2. Todos los derechos reservados.</p>
        </div>
      </footer>
    </div>
  );
}