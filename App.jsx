import DashboardLayout from './components/DashboardLayout';
import PlantCard from './components/PlantCard';

function App() {
  return (
    <DashboardLayout>
      <h1 className="text-2xl font-bold mb-6 text-gray-800">My Plants</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        <PlantCard />
        <PlantCard />
        <PlantCard />
      </div>
    </DashboardLayout>
  );
}

export default App;