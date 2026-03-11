import React from 'react';
// Pasar props de componente Padre a componente Hijo.
// Recibe "titulo" y "subtitulo" de la página que lo invoque.
export default function SectionTitle({ titulo, subtitulo }) {
  return (
    <div className="mb-4 text-center">
      <h2 className="fw-bold" style={{ color: '#2c3e50' }}>{titulo}</h2>
      {subtitulo && <p className="text-muted">{subtitulo}</p>}
      <hr style={{ width: '50px', margin: '10px auto', border: '2px solid #00A86B' }} />
    </div>
  );
}