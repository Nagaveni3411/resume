import { NavLink, Outlet } from "react-router-dom";

function AppLayout() {
  return (
    <div className="app-root">
      <header className="top-nav">
        <p className="brand">AI Resume Builder</p>
        <nav className="nav-links">
          <NavLink to="/builder" className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}>
            Builder
          </NavLink>
          <NavLink to="/preview" className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}>
            Preview
          </NavLink>
          <NavLink to="/proof" className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}>
            Proof
          </NavLink>
        </nav>
      </header>
      <main className="page-wrap">
        <Outlet />
      </main>
    </div>
  );
}

export default AppLayout;
