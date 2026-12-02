import React from 'react';

export default function DiagnosticForm() {
  return (
    <div className="card shadow-sm border-0 mt-4 max-w-2xl mx-auto" style={{ maxWidth: '600px' }}>
      <div className="card-body p-4">
        <h4 className="card-title text-success mb-4">New Plant Diagnostic</h4>
        <form>
          <div className="mb-3">
            <label className="form-label fw-bold">Plant Name</label>
            <input type="text" className="form-control" placeholder="e.g., Fiddle Leaf Fig" />
          </div>
          
          <div className="mb-3">
            <label className="form-label fw-bold">Upload Photo</label>
            <input type="file" className="form-control" accept="image/*" />
          </div>

          <div className="mb-4">
            <label className="form-label fw-bold">Symptoms</label>
            <textarea className="form-control" rows="3" placeholder="e.g., yellowing leaves, brown spots..."></textarea>
          </div>

          <button type="submit" className="btn btn-success w-100 fw-bold">
            Submit for Analysis
          </button>
        </form>
      </div>
    </div>
  );
}