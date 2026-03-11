import React from 'react';
import SectionTitle from '../components/SectionTitle';

export default function Contact() {
  return (
    <div className="container py-5">
      <SectionTitle titulo="Contacto" subtitulo="Encuéntranos en el campus" />
      <div className="row mt-4">
        <div className="col-md-4 mb-4">
          <div className="card shadow-sm border-0 p-4 h-100" style={{ backgroundColor: '#2c3e50', color: 'white' }}>
            <h5 style={{ color: '#00A86B' }}>📍 Encuéntranos en</h5>
            <p>Universidad Nacional Pedro Henríquez Ureña (UNPHU), Santo Domingo</p>
            
            <h5 className="mt-4" style={{ color: '#00A86B' }}>🕒 Horario de Servicios</h5>
            <ul className="list-unstyled">
                <li>Lunes a Viernes: 9:00 a.m - 7:00 p.m</li>
                <li>Sábados: 9:00 a.m - 5:00 p.m</li>
            </ul>
            
            <h5 className="mt-4" style={{ color: '#00A86B' }}>📞 Llámanos / Escríbenos</h5>
            <p className="fs-5">
              📱 +1 (809) 555-0199 <br/>
              <a href="https://wa.me/18095550199" target="_blank" rel="noopener noreferrer" className="btn mt-3 fw-bold shadow" style={{ backgroundColor: '#25D366', color: 'white' }}>
                 Chat en WhatsApp
              </a>
            </p>
          </div>
        </div>
        <div className="col-md-8 mb-4">
          <div className="card shadow-sm border-0 overflow-hidden h-100" style={{ borderRadius: '12px' }}>
            <iframe 
              src="https://maps.google.com/maps?q=UNPHU,Santo%20Domingo&t=&z=15&ie=UTF8&iwloc=&output=embed" 
              width="100%" height="100%" style={{ minHeight: '400px', border: 0 }} 
              allowFullScreen loading="lazy">
            </iframe>
          </div>
        </div>
      </div>
    </div>
  );
}