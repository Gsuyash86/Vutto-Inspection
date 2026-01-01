'use client';

import { useState } from 'react';

const PREDEFINED_CATEGORIES = [
  'Frame',
  'Wheels',
  'Brakes',
  'Drivetrain',
  'Suspension',
  'Handlebars',
  'Seat',
  'Pedals',
  'Chain',
  'Tires'
];

export default function InspectionPointForm({ onSubmit, onCancel, initialData = null }) {
  const [category, setCategory] = useState(initialData?.category || '');
  const [customCategory, setCustomCategory] = useState('');
  const [useCustomCategory, setUseCustomCategory] = useState(false);
  const [name, setName] = useState(initialData?.name || '');
  const [status, setStatus] = useState(initialData?.status || 'pass');
  const [notes, setNotes] = useState(initialData?.notes || '');
  const [order, setOrder] = useState(initialData?.order || 0);

  const handleSubmit = (e) => {
    e.preventDefault();
    const finalCategory = useCustomCategory ? customCategory : category;
    
    if (!finalCategory || !name) {
      alert('Please fill in category and name');
      return;
    }

    onSubmit({
      category: finalCategory,
      name,
      status,
      notes,
      order: parseInt(order) || 0
    });
  };

  return (
    <form onSubmit={handleSubmit} style={{
      padding: '15px',
      border: '1px solid #ddd',
      borderRadius: '5px',
      marginBottom: '15px',
      backgroundColor: '#f9f9f9'
    }}>
      <div style={{ marginBottom: '10px' }}>
        <label>
          <input
            type="checkbox"
            checked={!useCustomCategory}
            onChange={(e) => setUseCustomCategory(!e.target.checked)}
            style={{ marginRight: '5px' }}
          />
          Use predefined category
        </label>
      </div>

      {!useCustomCategory ? (
        <div style={{ marginBottom: '10px' }}>
          <label style={{ display: 'block', marginBottom: '5px' }}>Category:</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            style={{ width: '100%', padding: '5px' }}
            required
          >
            <option value="">Select category</option>
            {PREDEFINED_CATEGORIES.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>
      ) : (
        <div style={{ marginBottom: '10px' }}>
          <label style={{ display: 'block', marginBottom: '5px' }}>Custom Category:</label>
          <input
            type="text"
            value={customCategory}
            onChange={(e) => setCustomCategory(e.target.value)}
            style={{ width: '100%', padding: '5px' }}
            required
          />
        </div>
      )}

      <div style={{ marginBottom: '10px' }}>
        <label style={{ display: 'block', marginBottom: '5px' }}>Name:</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{ width: '100%', padding: '5px' }}
          required
        />
      </div>

      <div style={{ marginBottom: '10px' }}>
        <label style={{ display: 'block', marginBottom: '5px' }}>Status:</label>
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          style={{ width: '100%', padding: '5px' }}
        >
          <option value="pass">Pass</option>
          <option value="fail">Fail</option>
        </select>
      </div>

      <div style={{ marginBottom: '10px' }}>
        <label style={{ display: 'block', marginBottom: '5px' }}>Notes:</label>
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          style={{ width: '100%', padding: '5px', minHeight: '60px' }}
        />
      </div>

      <div style={{ marginBottom: '10px' }}>
        <label style={{ display: 'block', marginBottom: '5px' }}>Order:</label>
        <input
          type="number"
          value={order}
          onChange={(e) => setOrder(e.target.value)}
          style={{ width: '100%', padding: '5px' }}
        />
      </div>

      <div style={{ display: 'flex', gap: '10px' }}>
        <button
          type="submit"
          style={{
            padding: '8px 16px',
            backgroundColor: '#0070f3',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer'
          }}
        >
          {initialData ? 'Update' : 'Add'} Point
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
