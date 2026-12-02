import { useContext } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import DashboardLayout from './components/DashboardLayout';
import PlantCard from './components/PlantCard';
import DiagnosticForm from './components/DiagnosticForm';
import PlantProvider from './context/PlantContext.jsx';
import { PlantContext } from './context/PlantContext.js';

// Updated Inventory Component to map through real data
function Inventory() {
  const { state } = useContext(PlantContext);

  return (
    <>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="h4 text-success">My Garden Inventory</h2>
        <button className="btn btn-outline-success btn-sm">+ Add Plant</button>
      </div>
      <div className="row g-4 mb-5">
        {state.plants.map((plant) => (
          <div key={plant.id} className="col-12 col-md-6 col-lg-4">
            <PlantCard plant={plant} />
          </div>
        ))}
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
          <ul className="nav nav-tabs mb-4 border-success">
            <li className="nav-item">
              <Link className="nav-link text-success fw-bold" to="/">My Plants</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link text-success fw-bold" to="/diagnostics">Run Diagnostic</Link>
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