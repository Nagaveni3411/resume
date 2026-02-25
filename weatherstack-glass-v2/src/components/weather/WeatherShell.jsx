import { CloudSun, Compass, DatabaseZap, History, MapPin, Waves } from "lucide-react";
import { NavLink, Outlet } from "react-router-dom";

const navItems = [
  { to: "/", label: "Current", icon: CloudSun },
  { to: "/forecast", label: "Forecast", icon: Compass },
  { to: "/historical", label: "Historical", icon: History },
  { to: "/marine", label: "Marine", icon: Waves },
  { to: "/location", label: "Location", icon: MapPin }
];

function WeatherShell() {
  return (
    <div className="weather-app">
      <aside className="glass glass-nav">
        <div className="brand">
          <DatabaseZap size={20} />
          <div>
            <p className="brand-title">Nimbus Scope</p>
            <p className="brand-sub">Weatherstack SaaS Console</p>
          </div>
        </div>

        <nav className="nav-list">
          {navItems.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={label}
              to={to}
              end={to === "/"}
              className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
            >
              <Icon size={16} />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>
      </aside>

      <main className="content-area">
        <Outlet />
      </main>
    </div>
  );
}

export default WeatherShell;