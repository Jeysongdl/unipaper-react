import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Home() {
  const [ultimosProductos, setUltimosProductos] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    // Cargar productos
    fetch('https://localhost:7147/api/Product')
      .then(res => res.json())
      .then(data => {
        // Asumiendo que vienen ordenados, o los ordenamos y tomamos 4
        const ultimos = data.sort((a, b) => b.id - a.id).slice(0, 4);
        setUltimosProductos(ultimos);
      })
      .catch(err => console.error(err));

    // Cargar categorias
    fetch('https://localhost:7147/api/Category')
      .then(res => res.json())
      .then(data => setCategorias(data))
      .catch(err => console.error(err));
  }, []);

  const obtenerNombreCategoria = (id) => {
    const cat = categorias.find(c => c.id === id);
    return cat ? cat.name : "General";
  };

  const irACatalogoFiltrado = (id) => {
    navigate(`/catalogo?categoriaId=${id}`);
  };

  return (
    <>
      {/* HERO SECTION */}
      <div className="text-center py-5 text-white" style={{ backgroundColor: '#34495e' }}>
        <div className="container">
          <div style={{ display: 'inline-block', backgroundColor: '#3a546d', padding: '5px', borderRadius: '50%', marginBottom: '15px', boxShadow: '0 4px 8px rgba(0,0,0,0.2)' }}>
            <img src="/images/UniPaper_logo.png" alt="Logo" width="120" style={{ borderRadius: '50%' }} />
          </div>
          <h1 className="fw-bold display-4">UniPaper</h1>
          <p className="fs-4" style={{ color: '#00A86B' }}>Tu papelería en tu bolsillo</p>
        </div>
      </div>

      <div className="container my-5">
        {/* INFO CARDS */}
        <div className="row text-center mb-5">
          <div className="col-md-4">
            <div className="card shadow-sm border-0 h-100">
              <div className="card-body">
                <h1 className="text-primary">⏱️</h1>
                <h5 className="fw-bold">Ahorra Tiempo</h5>
                <p className="text-muted">Evita las largas filas. Pide desde tu celular en medio de la clase y solo pasa a recoger.</p>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card shadow-sm border-0 h-100">
              <div className="card-body">
                <h1 className="text-success">📐</h1>
                <h5 className="fw-bold">Material Especializado</h5>
                <p className="text-muted">Desde reglas T para arquitectura hasta libretas para sistemas. Tenemos lo que tu carrera exige.</p>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card shadow-sm border-0 h-100">
              <div className="card-body">
                <h1 className="text-warning">💳</h1>
                <h5 className="fw-bold">Pagos Seguros</h5>
                <p className="text-muted">Transacciones fáciles y protegidas con tu cuenta de estudiante UNPHU.</p>
              </div>
            </div>
          </div>
        </div>

        {/* CATEGORÍAS */}
        <h3 className="fw-bold text-center mb-4 border-bottom pb-2" style={{ color: '#2c3e50' }}>Explora nuestras Categorías</h3>
        <div className="row text-center mb-5 justify-content-center">
          {categorias.slice(0, 4).map(cat => {
             const icono = cat.name.includes("Arqui") ? "📐" : cat.name.includes("Escri") ? "🖊️" : "📚";
             return (
                <div className="col-6 col-md-3 mb-3" key={cat.id} onClick={() => irACatalogoFiltrado(cat.id)} style={{ cursor: 'pointer' }}>
                <div className="category-box shadow-sm">
                  <h2 className="mb-3">{icono}</h2>
                  <h6 className="fw-bold text-secondary">{cat.name}</h6>
                </div>
              </div>
             );
          })}
        </div>

        {/* ÚLTIMOS PRODUCTOS */}
        <h3 className="fw-bold text-center mb-4 border-bottom pb-2" style={{ color: '#2c3e50' }}>Últimos Productos Agregados</h3>
        <div className="row mb-5">
          {ultimosProductos.length === 0 ? <p className="text-center">Cargando novedades...</p> : 
            ultimosProductos.map(p => (
              <div className="col-md-3 col-6 mb-4" key={p.id}>
                <div className="card card-hover-effect h-100 border-0 shadow-sm">
                  <div className="p-3 text-center" style={{ height: '180px', backgroundColor: '#f8f9fa' }}>
                    <img 
                      src={`/images/productos/${p.categoryId}_${p.name.replace(/ /g, "_")}.png`} 
                      className="img-fluid h-100" 
                      alt={p.name} 
                      onError={(e) => { e.target.onerror = null; e.target.src='/images/placeholder.png' }} 
                      style={{ objectFit: 'contain' }} 
                    />
                  </div>
                  <div className="card-body text-center d-flex flex-column">
                    <span className="badge mb-2 mx-auto" style={{ backgroundColor: '#2c3e50' }}>{obtenerNombreCategoria(p.categoryId)}</span>
                    <h6 className="card-title fw-bold text-dark flex-grow-1">{p.name}</h6>
                    <h5 className="fw-bold" style={{ color: '#00A86B' }}>${p.price}</h5>
                    <button onClick={() => irACatalogoFiltrado(p.categoryId)} className="btn btn-sm btn-outline-dark w-100 mt-2">Ver en catálogo</button>
                  </div>
                </div>
              </div>
            ))
          }
        </div>

        {/* PREVIA DEL BLOG */}
        <h3 className="fw-bold text-center mb-4 border-bottom pb-2" style={{ color: '#2c3e50' }}>Últimas Noticias (Blog)</h3>
        <div className="row justify-content-center">
          <div className="col-md-4 mb-4">
            <Link to="/blog" className="text-decoration-none">
              <div className="card shadow-sm border-0 blog-card card-hover-effect">
                <span className="blog-date-badge">10 Mar</span>
                <img src="/images/manualidades.jpg" className="card-img-top" style={{ height: '200px', objectFit: 'cover' }} alt="Blog" onError={(e) => e.target.src='/images/UniPaper_logo.png'}/>
                <div className="card-body text-center">
                  <h6 className="fw-bold text-dark">5 Manualidades para Arquitectura</h6>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}