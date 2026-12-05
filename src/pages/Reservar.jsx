import { useEffect, useState } from 'react';
import { localDate, price } from '../format.js';

function bookingWindow(now) {
  const last = new Date(now);
  last.setDate(last.getDate() + 90);
  return { today: localDate(now), end: localDate(last) };
}

function available(date, time, now, seats) {
  const { today, end } = bookingWindow(now);
  return seats > 0 && date >= today && date <= end && new Date(date + 'T' + time) > now;
}

export default function Reservar({ route, draft, onChange, onContinue }) {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const { today, end } = bookingWindow(now);
  const { date, time, passengers } = draft;
  const validDate = date >= today && date <= end;
  const validTime = route.horarios.includes(time) && available(date, time, now, route.cuposPorHorario);
  const quantity = Number(passengers);
  const validQuantity = Number.isInteger(quantity) && quantity >= 1 && quantity <= route.cuposPorHorario;

  return (
    <>
      <h1>Reservar</h1>
      <p className="subtitle">{route.nombre}</p>
      <form className="booking-form" onSubmit={(event) => {
        event.preventDefault();
        if (validQuantity && validTime && available(date, time, new Date(), route.cuposPorHorario)) onContinue();
      }}>
        <div className="card fields">
          <label htmlFor="date">Fecha</label>
          <input id="date" type="date" min={today} max={end} value={date} required onInput={(event) => {
            const nextDate = event.target.value;
            onChange({
              ...draft,
              date: nextDate,
              time: available(nextDate, time, new Date(), route.cuposPorHorario) ? time : '',
            });
          }} />
          {validDate && (
            <fieldset>
              <legend>Horario</legend>
              <div className="chips">
                {route.horarios.map((slot) => (
                  <button key={slot} type="button" className="chip" aria-pressed={validTime && time === slot}
                    disabled={!available(date, slot, now, route.cuposPorHorario)}
                    onClick={() => onChange({ ...draft, time: slot })}>{slot}</button>
                ))}
              </div>
            </fieldset>
          )}
          <label htmlFor="passengers">Cantidad de pasajeros</label>
          <input id="passengers" type="number" inputMode="numeric" min="1" max={route.cuposPorHorario} step="1"
            value={passengers} required disabled={!validTime}
            onChange={(event) => onChange({ ...draft, passengers: event.target.value })} />
          {validTime && !validQuantity && <p className="field-help">Ingresa un número entero entre 1 y {route.cuposPorHorario}.</p>}
          <output className="total" aria-live="polite">
            {validTime && validQuantity && <><span>Precio total</span><strong>{price(route.precio * quantity)}</strong></>}
          </output>
        </div>
        <button className="primary" type="submit" disabled={!validTime || !validQuantity}>Continuar</button>
      </form>
    </>
  );
}
