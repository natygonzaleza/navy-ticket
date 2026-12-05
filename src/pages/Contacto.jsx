import { useState } from 'react';

export default function Contacto({ onBack, onConfirm }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');

  return (
    <>
      <button className="back" type="button" onClick={onBack}>
        <span className="material-symbols-outlined" aria-hidden="true">arrow_back</span>
        Volver a Reservar
      </button>
      <h1>Datos de contacto</h1>
      <p className="subtitle">Ingresa tu nombre completo y un email o teléfono.</p>
      <form className="booking-form" onSubmit={(event) => {
        event.preventDefault();
        if (name.trim() && (email.trim() || phone.trim())) {
          onConfirm({ name: name.trim(), email: email.trim(), phone: phone.trim() });
        }
      }}>
        <div className="card fields">
          <label htmlFor="name">Nombre completo</label>
          <input id="name" autoComplete="name" value={name} required onChange={(event) => setName(event.target.value)} />
          <label htmlFor="email">Email</label>
          <input id="email" type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} />
          <label htmlFor="phone">Teléfono</label>
          <input id="phone" type="tel" autoComplete="tel" value={phone} onChange={(event) => setPhone(event.target.value)} />
        </div>
        <button className="primary" type="submit" disabled={!name.trim() || (!email.trim() && !phone.trim())}>Confirmar reserva</button>
      </form>
    </>
  );
}
