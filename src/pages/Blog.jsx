import React from 'react';
import SectionTitle from '../components/SectionTitle';

export default function Blog() {
  // Datos estáticos simulados para el blog
  const articulos = [
    { id: 1, titulo: "5 Manualidades para Arquitectura", fecha: "10 Mar", imagen: "manualidades.jpg", extracto: "Descubre cómo construir maquetas con materiales reciclados..." },
    { id: 2, titulo: "Nuevas calculadoras científicas en stock", fecha: "05 Mar", imagen: "calculadora.jpg", extracto: "Llegó el modelo fx-991EX ideal para estudiantes de ingeniería..." },
    { id: 3, titulo: "Organiza tus apuntes con el método Cornell", fecha: "28 Feb", imagen: "apuntes.jpg", extracto: "Maximiza tu retención de información usando libretas divididas..." }
  ];

  return (
    <div className="container py-5">
      <SectionTitle titulo="Blog Informativo" subtitulo="Noticias, tips y manualidades" />
      
      <div className="row mt-4">
        {articulos.map(art => (
          <div className="col-md-4 mb-4" key={art.id}>
            <div className="card shadow-sm border-0 blog-card h-100 card-hover-effect">
              <span className="blog-date-badge">{art.fecha}</span>
              <img src={`/images/${art.imagen}`} className="card-img-top" style={{ height: '200px', objectFit: 'cover' }} alt={art.titulo} onError={(e) => e.target.src='/images/UniPaper_logo.png'}/>
              <div className="card-body">
                <h5 className="fw-bold text-dark">{art.titulo}</h5>
                <p className="text-muted">{art.extracto}</p>
                <button className="btn btn-sm btn-outline-dark">Leer más</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}