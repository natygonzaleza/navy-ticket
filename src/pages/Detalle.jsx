import Carousel from '../components/Carousel.jsx';
import { price } from '../format.js';

export default function Detalle({ route, onBook }) {
  return (
    <>
      <h1>{route.nombre}</h1>
      <Carousel photos={route.fotos} />
      <div className="card details">
        <p>{route.descripcion}</p>
        <dl className="summary">
          <div><dt>Duración</dt><dd>{route.duracion}</dd></div>
          <div><dt>Precio por persona</dt><dd>{price(route.precio)}</dd></div>
          <div><dt>Cupos restantes</dt><dd>{route.cuposPorHorario}</dd></div>
        </dl>
      </div>
      <button className="primary" type="button" onClick={onBook}>Reservar</button>
    </>
  );
}
