import { useState } from 'react';
import Header from './components/Header.jsx';
import BottomNav from './components/BottomNav.jsx';
import Inicio from './pages/Inicio.jsx';
import Detalle from './pages/Detalle.jsx';
import Reservar from './pages/Reservar.jsx';
import Contacto from './pages/Contacto.jsx';
import Confirmacion from './pages/Confirmacion.jsx';
import Reservas from './pages/Reservas.jsx';
import mock from './data/mock.json';

const emptyDraft = { date: '', time: '', passengers: 1 };

export default function App() {
  const [screen, setScreen] = useState('inicio');
  const [route, setRoute] = useState(null);
  const [draft, setDraft] = useState(emptyDraft);
  const [bookings, setBookings] = useState([]);

  function go(to) {
    setScreen(to);
    window.scrollTo(0, 0);
  }

  function chooseRoute(selected) {
    setRoute(selected);
    setDraft(emptyDraft);
    go('detalle');
  }

  function confirm(contact) {
    const booking = {
      ...draft,
      route: route.nombre,
      contact,
      total: route.precio * Number(draft.passengers),
      code: 'NT-' + crypto.randomUUID().slice(0, 8).toUpperCase(),
    };
    setBookings((previous) => [booking, ...previous]);
    go('confirmacion');
  }

  let content;
  switch (screen) {
    case 'detalle':
      content = <Detalle route={route} onBook={() => go('reservar')} />;
      break;
    case 'reservar':
      content = <Reservar route={route} draft={draft} onChange={setDraft} onContinue={() => go('contacto')} />;
      break;
    case 'contacto':
      content = <Contacto onBack={() => go('reservar')} onConfirm={confirm} />;
      break;
    case 'confirmacion':
      content = <Confirmacion booking={bookings[0]} onHome={() => go('inicio')} />;
      break;
    case 'reservas':
      content = <Reservas bookings={bookings} />;
      break;
    default:
      content = <Inicio routes={mock.rutas} onSelect={chooseRoute} />;
  }

  return (
    <>
      <Header />
      <main className="container page" key={screen}>{content}</main>
      <BottomNav activeTab={screen === 'reservas' ? 'reservas' : 'inicio'} onTabChange={go} />
    </>
  );
}
