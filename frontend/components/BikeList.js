'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { getBikes } from '../lib/api';

export default function BikeList({ refreshTrigger }) {
  const [bikes, setBikes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadBikes();
  }, [refreshTrigger]);

  const loadBikes = async () => {
    try {
      setLoading(true);
      const data = await getBikes();
      setBikes(data);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div style={{ padding: '20px' }}>Loading bikes...</div>;
  }

  if (error) {
    return <div style={{ padding: '20px', color: 'red' }}>Error: {error}</div>;
  }

  return (
    <div style={{ padding: '20px' }}>
      <h1 style={{ marginBottom: '20px' }}>Bikes</h1>
      {bikes.length === 0 ? (
        <p>No bikes found. Create a bike to get started.</p>
      ) : (
        <div style={{ display: 'grid', gap: '15px' }}>
          {bikes.map((bike) => (
            <Link
              key={bike._id}
              href={`/bikes/${bike._id}`}
              style={{
                display: 'block',
                padding: '15px',
                border: '1px solid #ddd',
                borderRadius: '5px',
                textDecoration: 'none',
                color: 'inherit',
              }}
            >
              <div style={{ fontWeight: 'bold', marginBottom: '5px' }}>
                {bike.make} {bike.model} ({bike.year})
              </div>
              <div style={{ fontSize: '14px', color: '#666' }}>
                Purchase Price: ${bike.purchasePrice} | Status: {bike.status}
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
