import { useState, useContext } from 'react';
import axios from 'axios';
import { PlantContext } from '../context/PlantContext';

export default function AddPlantModal({ show, onClose }) {
  const { dispatch } = useContext(PlantContext);
  const [formData, setFormData] = useState({
    name: '',
    status: 'Healthy',
    waterFrequencyDays: 7
  });
  
  // State to hold the selected image file
  const [imageFile, setImageFile] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handler for the file input
  const handleFileChange = (e) => {
    setImageFile(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // 1. Construct FormData to handle the file upload and text data together
    const submitData = new FormData();
    submitData.append('name', formData.name);
    submitData.append('status', formData.status);
    submitData.append('waterFrequencyDays', formData.waterFrequencyDays);
    
    if (imageFile) {
      submitData.append('image', imageFile);
    }

    try {
      // 2. Send POST request with multipart/form-data headers
      const response = await axios.post('http://localhost:5000/api/plants', submitData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      
      // 3. Update global state with the new plant
      dispatch({ type: 'ADD_PLANT', payload: response.data });
      
      // 4. Reset form and close modal
      setFormData({ name: '', status: 'Healthy', waterFrequencyDays: 7 });
      setImageFile(null); // Clear the file state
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
              {/* New File Input for Image Upload */}
              <div className="mb-3">
                <label className="form-label fw-bold">Upload Plant Photo</label>
                <input 
                  type="file" 
                  className="form-control" 
                  accept="image/*" 
                  onChange={handleFileChange} 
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