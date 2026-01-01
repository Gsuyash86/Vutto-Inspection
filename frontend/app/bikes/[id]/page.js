'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { getBikeById } from '../../../lib/api';
import BikeCard from '../../../components/BikeCard';
import InspectionForm from '../../../components/InspectionForm';

export default function BikeDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [bike, setBike] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadBike();
  }, [params.id]);

  const loadBike = async () => {
    try {
      setLoading(true);
      const data = await getBikeById(params.id);
      setBike(data);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div style={{ padding: '20px' }}>Loading bike details...</div>;
  }

  if (error) {
    return <div style={{ padding: '20px', color: 'red' }}>Error: {error}</div>;
  }

  if (!bike) {
    return <div style={{ padding: '20px' }}>Bike not found</div>;
  }

  return (
    <div style={{ padding: '20px' }}>
      <Link href="/" style={{ color: '#0070f3', textDecoration: 'none', marginBottom: '20px', display: 'inline-block' }}>
        ← Back to Bikes
      </Link>
      
      <BikeCard bike={bike} />
      
      <div style={{ marginTop: '30px' }}>
        <h2>Inspections</h2>
        <InspectionForm bikeId={bike._id} />
        
        {bike.inspections && bike.inspections.length > 0 && (
          <div style={{ marginTop: '20px' }}>
            <h3>Previous Inspections</h3>
            <div style={{ display: 'grid', gap: '10px' }}>
              {bike.inspections.map((inspection) => (
                <Link
                  key={inspection._id}
                  href={`/inspections/${inspection._id}`}
                  style={{
                    display: 'block',
                    padding: '15px',
                    border: '1px solid #ddd',
                    borderRadius: '5px',
                    textDecoration: 'none',
                    color: 'inherit',
                  }}
                >
                  <div style={{ fontWeight: 'bold' }}>
                    Inspection #{inspection._id.slice(-6)}
                  </div>
                  <div style={{ fontSize: '14px', color: '#666', marginTop: '5px' }}>
                    Status: {inspection.status} | 
                    {inspection.decision && ` Decision: ${inspection.decision} |`}
                    {inspection.totalRefurbCost > 0 && ` Cost: $${inspection.totalRefurbCost.toFixed(2)}`}
                  </div>
                  <div style={{ fontSize: '12px', color: '#999', marginTop: '5px' }}>
                    Created: {new Date(inspection.createdAt).toLocaleString()}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
