import React from 'react';
import DashboardLayout from './components/DashboardLayout';
import PlantCard from './components/PlantCard';
import DiagnosticForm from './components/DiagnosticForm';
import { PlantProvider } from './context/PlantContext';

function App() {
  return (
    <PlantProvider>
      <DashboardLayout>
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2 className="h4 text-success">My Garden Inventory</h2>
          <button className="btn btn-outline-success btn-sm">+ Add Plant</button>
        </div>
        
        <div className="row g-4 mb-5">
          <div className="col-12 col-md-6 col-lg-4"><PlantCard /></div>
          <div className="col-12 col-md-6 col-lg-4"><PlantCard /></div>
          <div className="col-12 col-md-6 col-lg-4"><PlantCard /></div>
        </div>
        
        <hr className="mb-5" />
        
        <DiagnosticForm />
      </DashboardLayout>
    </PlantProvider>
  );
}

export default App;