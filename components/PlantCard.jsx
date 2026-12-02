import React from 'react';

export default function PlantCard() {
  return (
    <div className="card h-100 shadow-sm border-0">
      <div className="bg-secondary bg-opacity-10 rounded-top d-flex align-items-center justify-content-center text-muted" style={{ height: '180px' }}>
        [Plant Image]
      </div>
      <div className="card-body">
        <h5 className="card-title text-dark">Monstera Deliciosa</h5>
        <p className="card-text text-muted small">Status: Healthy</p>
        <button className="btn btn-sm btn-success w-100">View Care Schedule</button>
      </div>
    </div>
  );
}