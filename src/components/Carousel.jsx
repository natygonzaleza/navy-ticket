import { useRef, useState } from 'react';
import RouteImage from './RouteImage.jsx';

export default function Carousel({ photos }) {
  const count = photos.length;
  const track = useRef(null);
  const [index, setIndex] = useState(0);

  function move(offset) {
    const viewport = track.current;
    const next = Math.max(0, Math.min(count - 1, index + offset));
    viewport.scrollTo({
      left: next * viewport.clientWidth,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
    });
  }

  return (
    <section className="carousel" aria-label="Fotos de la ruta">
      <div className="carousel-track" ref={track} onScroll={(event) => {
        const viewport = event.currentTarget;
        setIndex(Math.round(viewport.scrollLeft / viewport.clientWidth));
      }}>
        {photos.map((photo) => <RouteImage key={photo.src} photo={photo} />)}
      </div>
      <button className="arrow previous" type="button" aria-label="Foto anterior" disabled={index === 0} onClick={() => move(-1)}>
        <span className="material-symbols-outlined" aria-hidden="true">chevron_left</span>
      </button>
      <button className="arrow next" type="button" aria-label="Foto siguiente" disabled={index === count - 1} onClick={() => move(1)}>
        <span className="material-symbols-outlined" aria-hidden="true">chevron_right</span>
      </button>
      <div className="dots" role="img" aria-label={'Foto ' + (index + 1) + ' de ' + count}>
        {Array.from({ length: count }, (_, dot) => <span key={dot} className={dot === index ? 'selected' : ''} />)}
      </div>
    </section>
  );
}
