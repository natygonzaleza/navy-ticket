import { displayDate } from '../format.js';

export default function Reservas({ bookings }) {
  return (
    <>
      <h1>Reservas</h1>
      {bookings.length === 0 ? (
        <div className="card empty">
          <span className="material-symbols-outlined" aria-hidden="true">confirmation_number</span>
          <p>Aún no tienes reservas</p>
        </div>
      ) : (
        <ul className="route-list">
          {bookings.map((booking) => (
            <li key={booking.code} className="card details">
              <h2>{booking.route}</h2>
              <dl className="summary">
                <div><dt>Fecha</dt><dd>{displayDate(booking.date)}</dd></div>
                <div><dt>Horario</dt><dd>{booking.time}</dd></div>
                <div><dt>Código de reserva</dt><dd>{booking.code}</dd></div>
              </dl>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
