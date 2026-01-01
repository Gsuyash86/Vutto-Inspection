'use client';

export default function BikeCard({ bike }) {
  return (
    <div style={{
      padding: '15px',
      border: '1px solid #ddd',
      borderRadius: '5px',
      marginBottom: '15px'
    }}>
      <h2>{bike.make} {bike.model} ({bike.year})</h2>
      <p>Purchase Price: ${bike.purchasePrice}</p>
      <p>Status: {bike.status}</p>
    </div>
  );
}
