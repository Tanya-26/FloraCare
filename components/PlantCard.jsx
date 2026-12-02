export default function PlantCard({ plant }) {
  return (
    <div className="card h-100 shadow-sm border-0 overflow-hidden">
      <img 
        src={plant.imageUrl} 
        alt={plant.name} 
        className="card-img-top"
        style={{ height: '220px', objectFit: 'cover' }}
      />
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-start mb-2">
          <h5 className="card-title text-dark mb-0">{plant.name}</h5>
          <span className={`badge ${plant.status === 'Healthy' ? 'bg-success text-white' : 'bg-warning text-dark'}`}>
            {plant.status}
          </span>
        </div>
        <button className="btn btn-sm btn-outline-success w-100 mt-3">
          View Care Schedule
        </button>
      </div>
    </div>
  );
}