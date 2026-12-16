import { useContext, useState } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import DashboardLayout from './components/DashboardLayout';
import PlantCard from './components/PlantCard';
import DiagnosticForm from './components/DiagnosticForm';
import PlantProvider from './context/PlantContext.jsx';
import { PlantContext } from './context/PlantContext.js';
import AddPlantModal from './components/AddPlantModal';
import monsteraImage from './assets/monstera deliciosa.png';
import CareSchedule from './components/CareSchedule';

function Inventory() {
  const { state } = useContext(PlantContext);
  const [showModal, setShowModal] = useState(false);
  const healthyCount = state.plants.filter((plant) => plant.status === 'Healthy').length;
  const attentionCount = state.plants.length - healthyCount;

  return (
    <div className="garden-page">
      <section className="garden-hero">
        <div className="garden-hero__copy">
          <span className="eyebrow"><span className="eyebrow__dot" /> YOUR PERSONAL GARDEN</span>
          <h1>Make room for <em>more green.</em></h1>
          <p>Keep your plants happy with a little care, a little consistency, and a place to track it all.</p>
          <div className="garden-hero__actions">
            <button className="button button--primary" onClick={() => setShowModal(true)}>
              <span aria-hidden="true">+</span> Add a plant
            </button>
            <Link className="button button--quiet" to="/diagnostics">
              Check a plant <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
        <div className="garden-hero__photo">
          <img src={monsteraImage} alt="A thriving monstera plant" />
          <div className="photo-note">
            <span className="photo-note__icon" aria-hidden="true">✦</span>
            <div>
              <strong>Grow at your own pace</strong>
              <span>Every leaf is progress</span>
            </div>
          </div>
        </div>
      </section>

      <section className="garden-stats" aria-label="Garden overview">
        <article className="stat-card">
          <span className="stat-card__icon stat-card__icon--leaf" aria-hidden="true">✿</span>
          <div><span className="stat-card__label">In your garden</span><strong>{state.plants.length}</strong></div>
        </article>
        <article className="stat-card">
          <span className="stat-card__icon stat-card__icon--healthy" aria-hidden="true">✓</span>
          <div><span className="stat-card__label">Looking healthy</span><strong>{healthyCount}</strong></div>
        </article>
        <article className="stat-card">
          <span className="stat-card__icon stat-card__icon--care" aria-hidden="true">♡</span>
          <div><span className="stat-card__label">Need a little care</span><strong>{attentionCount}</strong></div>
        </article>
      </section>

      <section className="plant-section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">YOUR LITTLE JUNGLE</span>
            <h2>Your plants <span className="section-count">{state.plants.length}</span></h2>
          </div>
          <button className="text-button" onClick={() => setShowModal(true)}>+ Add plant</button>
        </div>

        <div className="plant-grid">
        {state.plants.map((plant) => (
          <div key={plant._id ?? plant.id ?? plant.name}>
            <PlantCard plant={plant} />
          </div>
        ))}
        {state.plants.length === 0 && (
          <div className="empty-garden">
            <span className="empty-garden__icon" aria-hidden="true">✿</span>
            <h3>Your garden is waiting</h3>
            <p>Add your first plant and start building a care routine.</p>
            <button className="button button--primary" onClick={() => setShowModal(true)}>Add your first plant</button>
          </div>
        )}
        </div>
      </section>

      <AddPlantModal 
        show={showModal} 
        onClose={() => setShowModal(false)} 
      />
    </div>
  );
}

function App() {
  return (
    <PlantProvider>
      <BrowserRouter>
        <DashboardLayout>
          <Routes>
            <Route path="/" element={<Inventory />} />
            <Route path="/diagnostics" element={<DiagnosticForm />} />
            <Route path="/care-schedule" element={<CareSchedule />} />
            <Route path="/care-schedule/:plantId" element={<CareSchedule />} />
          </Routes>
        </DashboardLayout>
      </BrowserRouter>
    </PlantProvider>
  );
}

export default App;