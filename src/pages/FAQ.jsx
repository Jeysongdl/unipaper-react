import React, { useState } from 'react';
import SectionTitle from '../components/SectionTitle';

// Componente que pueda cambiar la visibilidad de un elemento.
function FAQItem({ pregunta, respuesta }) {
  // Estado que controla si se muestra o no la respuesta
  const [visible, setVisible] = useState(false);

  return (
    <div className="card mb-3 border-0 shadow-sm">
      {/* Al hacer clic, invierte el valor booleano (de true a false y viceversa) */}
      <button 
        className="btn text-start fw-bold p-3 d-flex justify-content-between align-items-center" 
        onClick={() => setVisible(!visible)} 
        style={{ backgroundColor: visible ? '#00A86B' : '#2c3e50', color: 'white' }}
      >
        {pregunta} <span>{visible ? '▲' : '▼'}</span>
      </button>
      {/* Cambio de visibilidad. 
      Si "visible" es true, renderiza el div de abajo. Si es false, lo oculta del DOM. */}
      {visible && (
        <div className="card-body bg-white text-muted border">
          {respuesta}
        </div>
      )}
    </div>
  );
}

export default function FAQ() {
  return (
    <div className="container py-5" style={{ maxWidth: '800px' }}>
      <SectionTitle titulo="Preguntas Frecuentes" subtitulo="Resolvemos tus dudas" />
      <FAQItem 
        pregunta="¿Cómo recibo mi pedido en la universidad?" 
        respuesta="Al realizar tu pedido a través de UniPaper, puedes seleccionar pasar a recogerlo directamente por la vitrina de la papelería en el campus de la UNPHU sin hacer fila, mostrando tu código de orden." 
      />
      <FAQItem 
        pregunta="¿Necesito ser estudiante de la UNPHU para comprar?" 
        respuesta="Sí, nuestra aplicación está diseñada exclusivamente para la comunidad universitaria. Necesitarás ingresar con tu matrícula y correo institucional." 
      />
      <FAQItem 
        pregunta="¿Qué métodos de pago aceptan?" 
        respuesta="Aceptamos pagos con tarjeta de crédito/débito directamente en la app y pago en efectivo al momento de retirar tus materiales en la papelería física." 
      />
    </div>
  );
}