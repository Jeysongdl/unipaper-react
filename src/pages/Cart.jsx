import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import SectionTitle from '../components/SectionTitle';

export default function Cart() {
  const [items, setItems] = useState([]);
  const [categorias, setCategorias] = useState([]);

  useEffect(() => {
    let carritoStr = localStorage.getItem('carrito');
    if (carritoStr) {
      setItems(JSON.parse(carritoStr));
    }
    fetch('https://localhost:7147/api/Category')
      .then(res => res.json())
      .then(data => setCategorias(data))
      .catch(err => console.error(err));
  }, []);

  const obtenerNombreCategoria = (id) => {
    const cat = categorias.find(c => c.id === id);
    return cat ? cat.name : "General";
  };

  const guardarCarrito = (nuevosItems) => {
    setItems(nuevosItems);
    localStorage.setItem('carrito', JSON.stringify(nuevosItems));
  };

  // Componente que use un contador
  // Este método modifica el estado numérico del carrito
  const modificarCantidad = (id, cambio) => {
    const nuevosItems = [...items];
    const index = nuevosItems.findIndex(i => i.producto.id === id);
    if(index !== -1) {
      const item = nuevosItems[index];
      const stockSimulado = item.producto.stock || 10;
      
      // Lógica del contador: Incrementa o decrementa según el "cambio" (+1 o -1)
      let nuevaCantidad = item.cantidad + cambio;
      if (nuevaCantidad > stockSimulado) {
        alert("La cantidad de productos sobrepasa el stock disponible");
        return;
      }
      if (nuevaCantidad <= 0) {
        nuevaCantidad = 1; // // Evita que el contador baje a 0 o negativo
      }
      item.cantidad = nuevaCantidad;
      guardarCarrito(nuevosItems); // Actualiza el estado global del carrito
    }
  };

  const eliminarItem = (id) => {
    const nuevosItems = items.filter(i => i.producto.id !== id);
    guardarCarrito(nuevosItems);
  };

  const total = items.reduce((acc, item) => acc + (item.producto.price * item.cantidad), 0);

  return (
    <div className="container py-4" style={{ maxWidth: '800px', margin: 'auto' }}>
      <Link to="/catalogo" className="text-decoration-none fw-bold mb-4 d-inline-block d-print-none" style={{ color: '#00A86B' }}>← Volver al Catálogo</Link>
      
      <div className="d-print-none">
        <SectionTitle titulo="Mi Carrito de Compras" subtitulo="Revisa y finaliza tu compra" />
      </div>

      {items.length === 0 ? (
        <div className="text-center p-5 bg-white rounded shadow-sm border d-print-none">
          <h1 style={{ fontSize: '4rem' }}>🛒</h1>
          <h4 className="text-muted mt-3">Tu carrito está vacío</h4>
          <Link to="/catalogo" className="btn text-white mt-3" style={{ backgroundColor: '#00A86B' }}>Ir a comprar</Link>
        </div>
      ) : (
        <>
          <div className="card shadow-sm border-0 mb-4 d-print-none">
            <div className="card-body p-0">
              {items.map(item => (
                <div className="d-flex align-items-center p-3 border-bottom" key={item.producto.id}>
                  <div style={{ width: '80px', height: '80px', backgroundColor: '#f8f9fa', borderRadius: '8px', overflow: 'hidden', flexShrink: 0 }}>
                    <img src={`/images/productos/${item.producto.categoryId}_${item.producto.name.replace(/ /g, "_")}.png`} 
                        onError={(e) => { e.target.onerror = null; e.target.src='/images/placeholder.png' }} 
                        style={{ width: '100%', height: '100%', objectFit: 'contain' }} alt={item.producto.name}/>
                  </div>
                  <div className="ms-3 flex-grow-1">
                    <span className="badge mb-2 mx-auto" style={{ backgroundColor: '#2c3e50' }}>{obtenerNombreCategoria(item.producto.categoryId)}</span>
                    <h5 className="mb-0 fw-bold">{item.producto.name}</h5>
                    <p className="small text-muted mb-0">Stock: {item.producto.stock || 10} disp.</p>
                    <p className="mb-0 fw-bold" style={{ color: '#00A86B' }}>${item.producto.price}</p>
                  </div>
                  
                  <div className="d-flex align-items-center mx-3 border rounded">
                    <button className="btn btn-light border-0 px-3 fw-bold text-danger" onClick={() => modificarCantidad(item.producto.id, -1)}>-</button>
                    <input type="text" readOnly className="form-control text-center border-0 fw-bold" value={item.cantidad} style={{ width: '50px', backgroundColor: 'white' }} />
                    <button className="btn btn-light border-0 px-3 fw-bold text-success" onClick={() => modificarCantidad(item.producto.id, 1)}>+</button>
                  </div>

                  <button className="btn btn-outline-danger border-0" title="Eliminar del carrito" onClick={() => eliminarItem(item.producto.id)}>
                    <h4 className="mb-0">✖</h4>
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-light p-4 rounded shadow-sm d-flex justify-content-between align-items-center d-print-none">
            <h3 className="mb-0 fw-bold">Total: <span style={{ color: '#00A86B' }}>${total.toFixed(2)}</span></h3>
              <button className="btn text-white px-5 py-2 fw-bold fs-5" style={{ backgroundColor: '#00A86B' }} onClick={() => window.print()}>
              Procesar Pago (Generar Factura)
              </button>
          </div>

          {/* PLANTILLA DE FACTURA (Solo visible al imprimir) */}
          <div className="factura-print">
            <div style={{ textAlign: 'center', marginBottom: '20px' }}>
                <h2>UniPaper</h2>
                <h4>FACTURA</h4>
                <p>No. {Math.floor(Math.random() * 900000) + 100000}</p>
                <p>Universidad Nacional Pedro Henríquez Ureña (UNPHU)</p>
                <p>Fecha: {new Date().toLocaleString()}</p>
                <p>Tipo: Contado</p>
            </div>
            <hr style={{ borderTop: '2px dashed black' }} />
            <table style={{ width: '100%', textAlign: 'left', marginBottom: '20px' }}>
                <thead>
                    <tr>
                        <th>Producto</th>
                        <th>Cantidad</th>
                        <th>Precio Unit.</th>
                        <th>Subtotal</th>
                    </tr>
                </thead>
                <tbody>
                    {items.map(item => (
                        <tr key={`print-${item.producto.id}`}>
                            <td>{item.producto.name}</td>
                            <td>{item.cantidad}</td>
                            <td>${item.producto.price}</td>
                            <td>${(item.producto.price * item.cantidad).toFixed(2)}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
            <hr style={{ borderTop: '2px dashed black' }} />
            <div style={{ textAlign: 'right', marginTop: '10px' }}>
                <h3>TOTAL: ${total.toFixed(2)}</h3>
            </div>
              <div style={{ textAlign: 'center', marginTop: '40px' }}>
                <p>Gracias por su compra</p>
                <p style={{ fontSize: '0.8rem' }}>Generado el: {new Date().toLocaleString()}</p>
            </div>
          </div>
        </>
      )}
    </div>
  );
}