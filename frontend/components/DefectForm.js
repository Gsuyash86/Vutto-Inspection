'use client';

import { useState } from 'react';

export default function DefectForm({ onSubmit, onCancel }) {
  const [type, setType] = useState('');
  const [severity, setSeverity] = useState('minor');
  const [description, setDescription] = useState('');
  const [refurbCost, setRefurbCost] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!type || !description || !refurbCost) {
      alert('Please fill in all required fields');
      return;
    }

    onSubmit({
      type,
      severity,
      description,
      refurbCost: parseFloat(refurbCost)
    });
  };

  return (
    <form onSubmit={handleSubmit} style={{
      padding: '15px',
      border: '1px solid #ddd',
      borderRadius: '5px',
      marginBottom: '15px',
      backgroundColor: '#fff3cd'
    }}>
      <h4 style={{ marginTop: 0 }}>Add Defect</h4>

      <div style={{ marginBottom: '10px' }}>
        <label style={{ display: 'block', marginBottom: '5px' }}>Type:</label>
        <input
          type="text"
          value={type}
          onChange={(e) => setType(e.target.value)}
          style={{ width: '100%', padding: '5px' }}
          placeholder="e.g., Scratch, Rust, Wear"
          required
        />
      </div>

      <div style={{ marginBottom: '10px' }}>
        <label style={{ display: 'block', marginBottom: '5px' }}>Severity:</label>
        <select
          value={severity}
          onChange={(e) => setSeverity(e.target.value)}
          style={{ width: '100%', padding: '5px' }}
        >
          <option value="minor">Minor</option>
          <option value="major">Major</option>
          <option value="critical">Critical</option>
        </select>
      </div>

      <div style={{ marginBottom: '10px' }}>
        <label style={{ display: 'block', marginBottom: '5px' }}>Description:</label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          style={{ width: '100%', padding: '5px', minHeight: '60px' }}
          required
        />
      </div>

      <div style={{ marginBottom: '10px' }}>
        <label style={{ display: 'block', marginBottom: '5px' }}>Refurb Cost ($):</label>
        <input
          type="number"
          step="0.01"
          value={refurbCost}
          onChange={(e) => setRefurbCost(e.target.value)}
          style={{ width: '100%', padding: '5px' }}
          required
        />
      </div>

      <div style={{ display: 'flex', gap: '10px' }}>
        <button
          type="submit"
          style={{
            padding: '8px 16px',
            backgroundColor: '#dc3545',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer'
          }}
        >
          Add Defect
        </button>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            style={{
              padding: '8px 16px',
              backgroundColor: '#666',
              color: 'white',
              border: 'none',
              borderRadius: '5px',
              cursor: 'pointer'
            }}
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
