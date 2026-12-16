import { Link, NavLink } from 'react-router-dom';

export default function DashboardLayout({ children }) {
  return (
    <div className="app-shell">
      <header className="site-header">
        <div className="site-header__inner">
          <div className="brand-lockup">
            <Link className="brand" to="/" aria-label="FloraCare home">
              <span className="brand__mark" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none">
                  <path d="M20.5 3.5C11.3 3.5 5 7.3 5 14.1a5.4 5.4 0 0 0 5.5 5.5c6.8 0 10.6-6.3 10-16.1Z" />
                  <path d="M4 21c3-4.1 6.7-7.5 12-10" />
                </svg>
              </span>
              <span>FloraCare</span>
            </Link>
            <span className="brand-tagline">Plant care, made thoughtful</span>
          </div>

          <nav className="main-nav" aria-label="Main navigation">
            <NavLink to="/" end className={({ isActive }) => isActive ? 'main-nav__link is-active' : 'main-nav__link'}>
              My garden
            </NavLink>
            <NavLink to="/diagnostics" className={({ isActive }) => isActive ? 'main-nav__link is-active' : 'main-nav__link'}>
              Plant check
            </NavLink>
            <NavLink to="/care-schedule" className={({ isActive }) => isActive ? 'main-nav__link is-active' : 'main-nav__link'}>
              Care schedule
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
        <div className="site-footer__main">
          <div className="site-footer__brand">
            <Link className="brand" to="/" aria-label="FloraCare home">
              <span className="brand__mark" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none">
                  <path d="M20.5 3.5C11.3 3.5 5 7.3 5 14.1a5.4 5.4 0 0 0 5.5 5.5c6.8 0 10.6-6.3 10-16.1Z" />
                  <path d="M4 21c3-4.1 6.7-7.5 12-10" />
                </svg>
              </span>
              <span>FloraCare</span>
            </Link>
            <p>A little care goes a long way. Get to know your plants and find thoughtful next steps when they need extra attention.</p>
          </div>

          <div className="site-footer__links">
            <span className="site-footer__heading">Explore</span>
            <NavLink to="/" end>My garden</NavLink>
            <NavLink to="/diagnostics">Plant health check</NavLink>
            <NavLink to="/care-schedule">Care schedules</NavLink>
          </div>

          <div className="site-footer__cta">
            <span className="site-footer__heading">Not sure what your plant needs?</span>
            <p>Start with what you can see and take it one step at a time.</p>
            <Link className="button button--primary" to="/diagnostics">
              Check a plant <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
        <div className="site-footer__bottom">
          <span>© {new Date().getFullYear()} FloraCare</span>
          <span>AI suggestions are a helpful starting point, not a substitute for expert advice.</span>
        </div>
      </footer>
    </div>
  );
}