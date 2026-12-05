import { displayDate, price } from '../format.js';

export default function Confirmacion({ booking, onHome }) {
  return (
    <>
      <h1>Confirmación</h1>
      <div className="card details">
        <h2>{booking.route}</h2>
        <dl className="summary">
          <div><dt>Fecha</dt><dd>{displayDate(booking.date)}</dd></div>
          <div><dt>Horario</dt><dd>{booking.time}</dd></div>
          <div><dt>Pasajeros</dt><dd>{booking.passengers}</dd></div>
          <div><dt>Precio total</dt><dd>{price(booking.total)}</dd></div>
          <div><dt>Código de reserva</dt><dd>{booking.code}</dd></div>
        </dl>
      </div>
      <p className="subtitle">Recibirás la confirmación por email.</p>
      <button className="primary" type="button" onClick={onHome}>Volver a Inicio</button>
    </>
  );
}
