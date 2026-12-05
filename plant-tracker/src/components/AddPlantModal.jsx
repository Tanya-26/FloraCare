import React, { useState, useContext } from 'react';
import axios from 'axios';
import { PlantContext } from '../context/PlantContext';

export default function AddPlantModal({ show, onClose }) {
  const { dispatch } = useContext(PlantContext);
  const [formData, setFormData] = useState({
    name: '',
    status: 'Healthy',
    waterFrequencyDays: 7
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // 1. Send POST request to your Express backend
      const response = await axios.post('http://localhost:5000/api/plants', formData);
      
      // 2. Update global state with the new plant
      dispatch({ type: 'ADD_PLANT', payload: response.data });
      
      // 3. Reset form and close modal
      setFormData({ name: '', status: 'Healthy', waterFrequencyDays: 7 });
      onClose();
    } catch (error) {
      console.error('Error adding plant:', error);
      alert('Failed to add plant. Is your backend running?');
    }
  };

  if (!show) return null;

  return (
    <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content">
          <div className="modal-header bg-success text-white">
            <h5 className="modal-title">Add a New Plant</h5>
            <button type="button" className="btn-close btn-close-white" onClick={onClose}></button>
          </div>
          <form onSubmit={handleSubmit}>
            <div className="modal-body">
              <div className="mb-3">
                <label className="form-label fw-bold">Plant Name</label>
                <input 
                  type="text" 
                  className="form-control" 
                  name="name" 
                  value={formData.name} 
                  onChange={handleChange} 
                  required 
                />
              </div>
              <div className="mb-3">
                <label className="form-label fw-bold">Current Status</label>
                <select 
                  className="form-select" 
                  name="status" 
                  value={formData.status} 
                  onChange={handleChange}
                >
                  <option value="Healthy">Healthy</option>
                  <option value="Needs Water">Needs Water</option>
                  <option value="Needs Attention">Needs Attention</option>
                  <option value="Sick">Sick</option>
                </select>
              </div>
              <div className="mb-3">
                <label className="form-label fw-bold">Watering Frequency (Days)</label>
                <input 
                  type="number" 
                  className="form-control" 
                  name="waterFrequencyDays" 
                  value={formData.waterFrequencyDays} 
                  onChange={handleChange} 
                  min="1" 
                  required 
                />
              </div>
            </div>
            <div className="modal-footer">
              <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
              <button type="submit" className="btn btn-success">Save Plant</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}