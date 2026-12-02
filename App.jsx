import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import DashboardLayout from './components/DashboardLayout';
import PlantCard from './components/PlantCard';
import DiagnosticForm from './components/DiagnosticForm';
import { PlantProvider } from './context/PlantContext';

// We extract the inventory grid into its own sub-component for the router
function Inventory() {
  return (
    <>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="h4 text-success">My Garden Inventory</h2>
        <button className="btn btn-outline-success btn-sm">+ Add Plant</button>
      </div>
      <div className="row g-4 mb-5">
        <div className="col-12 col-md-6 col-lg-4"><PlantCard /></div>
        <div className="col-12 col-md-6 col-lg-4"><PlantCard /></div>
        <div className="col-12 col-md-6 col-lg-4"><PlantCard /></div>
      </div>
    </>
  );
}

function App() {
  return (
    <PlantProvider>
      <BrowserRouter>
        <DashboardLayout>
          {/* Sub-navigation for the routes */}
          <ul className="nav nav-tabs mb-4">
            <li className="nav-item">
              <Link className="nav-link text-success" to="/">My Plants</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link text-success" to="/diagnostics">Run Diagnostic</Link>
            </li>
          </ul>

          <Routes>
            <Route path="/" element={<Inventory />} />
            <Route path="/diagnostics" element={<DiagnosticForm />} />
          </Routes>
        </DashboardLayout>
      </BrowserRouter>
    </PlantProvider>
  );
}

export default App;