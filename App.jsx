import React from 'react';
import DashboardLayout from './components/DashboardLayout';
import PlantCard from './components/PlantCard';
import DiagnosticForm from './components/DiagnosticForm';

function App() {
  return (
    <DashboardLayout>
      <div className="mb-10">
        <h1 className="text-2xl font-bold mb-6 text-gray-800">My Plants</h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          <PlantCard />
          <PlantCard />
          <PlantCard />
        </div>
      </div>
      
      <div className="border-t pt-8">
        <DiagnosticForm />
      </div>
    </DashboardLayout>
  );
}

export default App;