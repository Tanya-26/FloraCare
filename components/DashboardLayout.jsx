import React from 'react';

export default function DashboardLayout({ children }) {
  return (
    <div className="bg-light min-vh-100">
      <nav className="navbar navbar-dark bg-success shadow-sm mb-4">
        <div className="container">
          <span className="navbar-brand mb-0 h1 fw-bold">FloraCare Dashboard</span>
        </div>
      </nav>
      <main className="container pb-5">
        {children}
      </main>
    </div>
  );
}