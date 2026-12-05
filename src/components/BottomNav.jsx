const tabs = [
  { id: 'inicio', label: 'Inicio', icon: 'home' },
  { id: 'reservas', label: 'Reservas', icon: 'confirmation_number' },
];

export default function BottomNav({ activeTab, onTabChange }) {
  return (
    <nav className="bottom-nav" aria-label="Navegación principal">
      <div className="container tabs">
        {tabs.map(({ id, label, icon }) => (
          <button key={id} type="button" aria-current={activeTab === id ? 'page' : undefined} onClick={() => onTabChange(id)}>
            <span className="material-symbols-outlined" aria-hidden="true">{icon}</span>
            {label}
          </button>
        ))}
      </div>
    </nav>
  );
}
