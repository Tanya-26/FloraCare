import { Link, NavLink } from 'react-router-dom';

export default function DashboardLayout({ children }) {
  return (
    <div className="app-shell">
      <header className="site-header">
        <div className="site-header__inner">
          <Link className="brand" to="/" aria-label="FloraCare home">
            <span className="brand__mark" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none">
                <path d="M20.5 3.5C11.3 3.5 5 7.3 5 14.1a5.4 5.4 0 0 0 5.5 5.5c6.8 0 10.6-6.3 10-16.1Z" />
                <path d="M4 21c3-4.1 6.7-7.5 12-10" />
              </svg>
            </span>
            <span>FloraCare</span>
          </Link>

          <nav className="main-nav" aria-label="Main navigation">
            <NavLink to="/" end className={({ isActive }) => isActive ? 'main-nav__link is-active' : 'main-nav__link'}>
              My garden
            </NavLink>
            <NavLink to="/diagnostics" className={({ isActive }) => isActive ? 'main-nav__link is-active' : 'main-nav__link'}>
              Plant check
            </NavLink>
          </nav>

          <Link className="header-cta" to="/diagnostics">
            <span>Get a diagnosis</span><span aria-hidden="true">↗</span>
          </Link>
        </div>
      </header>
      <main className="page-container">
        {children}
      </main>
      <footer className="site-footer">
        <span>FloraCare</span>
        <span>A little care goes a long way.</span>
      </footer>
    </div>
  );
}