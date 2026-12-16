import { useContext } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { PlantContext } from '../context/PlantContext';
import monsteraImage from '../assets/monstera deliciosa.png';

export default function PlantCard({ plant }) {
  const { dispatch } = useContext(PlantContext);
  const isHealthy = plant.status === 'Healthy';

  const handleDelete = async () => {
    if (window.confirm(`Are you sure you want to delete ${plant.name}?`)) {
      try {
        await axios.delete(`http://localhost:5000/api/plants/${plant._id}`);
        dispatch({ type: 'REMOVE_PLANT', payload: plant._id });
      } catch (error) {
        console.error('Error deleting plant:', error);
      }
    }
  };

  return (
    <article className="plant-card" style={{ position: 'relative' }}>
      {/* Delete Button */}
      <button 
        onClick={handleDelete}
        title="Delete Plant"
        aria-label={`Delete ${plant.name}`}
        style={{
          position: 'absolute',
          top: '10px',
          right: '10px',
          zIndex: 10,
          background: 'rgba(220, 53, 69, 0.9)',
          color: 'white',
          border: 'none',
          borderRadius: '50%',
          width: '30px',
          height: '30px',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '18px',
          fontWeight: 'bold',
          lineHeight: '1'
        }}
      >
        ×
      </button>

      <div className="plant-card__image">
        <img
          src={plant.imageUrl || monsteraImage}
          alt={plant.name}
          onError={(event) => {
            event.currentTarget.src = monsteraImage;
          }}
        />
        <span className={`plant-status ${isHealthy ? 'plant-status--healthy' : 'plant-status--care'}`}>
          <span className="plant-status__dot" />{plant.status || 'Needs attention'}
        </span>
      </div>
      <div className="plant-card__body">
        <div className="plant-card__title-row">
          <div>
            <span className="plant-card__kicker">YOUR PLANT</span>
            <h3>{plant.name}</h3>
          </div>
          <span className="plant-card__leaf" aria-hidden="true">✿</span>
        </div>
        <p>{isHealthy ? 'Looking lovely. Keep up your care routine.' : 'A little extra attention can make all the difference.'}</p>
        <Link className="plant-card__link" to={`/care-schedule/${encodeURIComponent(String(plant._id ?? plant.id ?? plant.name))}`}>
          View care schedule <span aria-hidden="true">→</span>
        </Link>
      </div>
    </article>
  );
}