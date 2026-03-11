import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import SectionTitle from '../components/SectionTitle';

export default function Catalog() {
  // Componente con un elemento que cambie de estado.
  // useState maneja los datos de la API y el texto del buscador en tiempo real.
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryIdParam = searchParams.get("categoriaId");

  const [productos, setProductos] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [busqueda, setBusqueda] = useState("");
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState(categoryIdParam ? parseInt(categoryIdParam) : null);
  
  // Conectarse a un web API en ASP.NET Core para obtener los productos y categorías.
  useEffect(() => {
    // Consumimos el Web API en el puerto 7147 (puerto del backend)
    fetch('https://localhost:7147/api/Product')
      .then(res => res.json())
      .then(data => setProductos(data))
      .catch(err => console.error(err));

    fetch('https://localhost:7147/api/Category')
      .then(res => res.json())
      .then(data => setCategorias(data))
      .catch(err => console.error(err));
  }, []);

  // Actualizar estado si la URL cambia
  useEffect(() => {
    if(categoryIdParam) setCategoriaSeleccionada(parseInt(categoryIdParam));
  }, [categoryIdParam]);

  const obtenerNombreCategoria = (id) => {
    const cat = categorias.find(c => c.id === id);
    return cat ? cat.name : "General";
  };

  const agregarAlCarrito = (producto) => {
    let carritoStr = localStorage.getItem('carrito');
    let carrito = carritoStr ? JSON.parse(carritoStr) : [];
    
    let itemExistente = carrito.find(i => i.producto.id === producto.id);
    if(itemExistente) {
      itemExistente.cantidad += 1;
    } else {
      carrito.push({ producto: producto, cantidad: 1 });
    }
    
    localStorage.setItem('carrito', JSON.stringify(carrito));
    alert(`¡${producto.name} se ha agregado a tu carrito!`);
  };

  const productosFiltrados = productos.filter(p => {
    const coincideCategoria = categoriaSeleccionada ? p.categoryId === categoriaSeleccionada : true;
    const coincideBusqueda = p.name.toLowerCase().includes(busqueda.toLowerCase());
    return coincideCategoria && coincideBusqueda;
  });

  const limpiarFiltros = () => {
    setCategoriaSeleccionada(null);
    setBusqueda("");
    setSearchParams({}); // Limpia la URL
  };

  return (
    <div className="container py-4">
      <SectionTitle titulo="Catálogo de Productos" subtitulo="Encuentra el material ideal para tu carrera" />
      
      <div className="row mt-4">
        {/* BARRA LATERAL */}
        <div className="col-md-3 mb-4">
          <div className="card shadow-sm border-0 sticky-top" style={{ top: '80px' }}>
            <div className="card-header text-white fw-bold" style={{ backgroundColor: '#2c3e50' }}>
              📁 Categorías
            </div>
            <ul className="list-group list-group-flush">
              <li 
                className={`list-group-item list-group-item-action ${!categoriaSeleccionada ? 'active' : ''}`}
                style={{ cursor: 'pointer', backgroundColor: !categoriaSeleccionada ? '#00A86B' : '', borderColor: !categoriaSeleccionada ? '#00A86B' : '' }}
                onClick={limpiarFiltros}
              >
                Toda la tienda
              </li>
              {categorias.map(cat => (
                <li 
                  key={cat.id}
                  className={`list-group-item list-group-item-action ${categoriaSeleccionada === cat.id ? 'active' : ''}`}
                  style={{ cursor: 'pointer', backgroundColor: categoriaSeleccionada === cat.id ? '#00A86B' : '', borderColor: categoriaSeleccionada === cat.id ? '#00A86B' : '' }}
                  onClick={() => setCategoriaSeleccionada(cat.id)}
                >
                  {cat.name}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* ÁREA PRINCIPAL */}
        <div className="col-md-9">
          <input 
            type="text" 
            placeholder="🔍 Buscar productos por nombre (ej. Cuaderno)..." 
            className="form-control form-control-lg shadow-sm mb-4" 
            style={{ borderRadius: '8px' }}
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />

          {productosFiltrados.length === 0 ? (
            <div className="text-center py-5 bg-white rounded shadow-sm border">
              <h1 style={{ fontSize: '4rem' }}>📦</h1>
              <h4 className="text-muted mt-3">No se encontraron productos en esta categoría o búsqueda.</h4>
              <button className="btn mt-3 text-white" style={{ backgroundColor: '#00A86B' }} onClick={limpiarFiltros}>Ver todo el catálogo</button>
            </div>
          ) : (
            <div className="row">
              {productosFiltrados.map(p => (
                <div className="col-md-6 col-lg-4 mb-4" key={p.id}>
                  <div className="product-card shadow-sm border-0 h-100 p-3 card-hover-effect">
                    <div className="product-placeholder text-center">
                      <img 
                        src={`/images/productos/${p.categoryId}_${p.name.replace(/ /g, "_")}.png`} 
                        alt={p.name} 
                        onError={(e) => { e.target.onerror = null; e.target.src='/images/placeholder.png' }}
                        style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }} 
                      />
                    </div>
                    <div className="text-center w-100 d-flex flex-column" style={{ flexGrow: 1 }}>
                      <span className="badge bg-secondary mb-2 mx-auto">{obtenerNombreCategoria(p.categoryId)}</span>
                      <h5 className="mb-2 fw-bold text-dark" style={{ fontSize: '1.1rem', minHeight: '40px' }}>{p.name}</h5>
                      {/* Cuadro simulado de stock */}
                      <p className="small text-muted mb-1">Stock: {p.stock || 10} disp.</p> 
                      <p className="product-price fw-bold mb-3">${p.price}</p>
                      
                      <button className="btn w-100 mt-auto fw-bold text-white shadow-sm" style={{ backgroundColor: '#00A86B' }} onClick={() => agregarAlCarrito(p)}>
                        Agregar al carrito
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}