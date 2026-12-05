import RouteImage from '../components/RouteImage.jsx';
import { price } from '../format.js';

export default function Inicio({ routes, onSelect }) {
  return (
    <>
      <h1>Inicio</h1>
      <h2>Rutas disponibles</h2>
      <ul className="route-list">
        {routes.map((route) => (
          <li key={route.id}>
            <button type="button" className="card route-card" onClick={() => onSelect(route)}>
              <RouteImage photo={route.fotos[0]} thumbnail />
              <div className="route-card-content">
                <strong className="route-name">{route.nombre}</strong>
                <span>{route.horarios.join(' · ')}</span>
                <span className="route-meta">
                  <strong>{price(route.precio)}</strong>
                  <span>{route.cuposPorHorario} cupos disponibles</span>
                </span>
              </div>
              <span className="material-symbols-outlined route-arrow" aria-hidden="true">chevron_right</span>
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}
