'use client';

import { useState } from 'react';

export default function MediaUpload({ onUpload, inspectionPointId }) {
  const [type, setType] = useState('image');
  const [uploading, setUploading] = useState(false);

  const handleFileSelect = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploading(true);

    // Mock upload - generate a mock URL
    // In a real app, this would upload to a storage service
    setTimeout(() => {
      const mockUrl = `https://mock-storage.example.com/${inspectionPointId}/${Date.now()}-${file.name}`;
      
      onUpload({
        type,
        url: mockUrl
      });

      setUploading(false);
      e.target.value = ''; // Reset file input
    }, 500);
  };

  return (
    <div style={{
      padding: '10px',
      border: '1px dashed #ddd',
      borderRadius: '5px',
      marginBottom: '10px'
    }}>
      <div style={{ marginBottom: '10px' }}>
        <label style={{ display: 'block', marginBottom: '5px' }}>Media Type:</label>
        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          style={{ width: '100%', padding: '5px' }}
        >
          <option value="image">Image</option>
          <option value="video">Video</option>
        </select>
      </div>

      <div>
        <label style={{ display: 'block', marginBottom: '5px' }}>Upload File:</label>
        <input
          type="file"
          accept={type === 'image' ? 'image/*' : 'video/*'}
          onChange={handleFileSelect}
          disabled={uploading}
          style={{ width: '100%', padding: '5px' }}
        />
        {uploading && <div style={{ marginTop: '5px', fontSize: '12px', color: '#666' }}>Uploading...</div>}
      </div>
    </div>
  );
}
