'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { 
  getInspectionById, 
  addInspectionPoint, 
  updateInspectionPoint,
  addDefect,
  addMedia,
  submitInspection 
} from '../../../lib/api';
import InspectionPointForm from '../../../components/InspectionPointForm';
import DefectForm from '../../../components/DefectForm';
import MediaUpload from '../../../components/MediaUpload';
import InspectionResult from '../../../components/InspectionResult';

export default function InspectionDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [inspection, setInspection] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showPointForm, setShowPointForm] = useState(false);
  const [editingPoint, setEditingPoint] = useState(null);
  const [showDefectForm, setShowDefectForm] = useState(null);
  const [showMediaUpload, setShowMediaUpload] = useState(null);

  useEffect(() => {
    loadInspection();
  }, [params.id]);

  const loadInspection = async () => {
    try {
      setLoading(true);
      // Ensure id is a string and handle array case (Next.js sometimes returns arrays)
      const inspectionId = Array.isArray(params.id) ? params.id[0] : params.id;
      if (!inspectionId) {
        throw new Error('Inspection ID is missing');
      }
      const data = await getInspectionById(inspectionId);
      setInspection(data);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleAddPoint = async (pointData) => {
    try {
      const inspectionId = Array.isArray(params.id) ? params.id[0] : params.id;
      await addInspectionPoint(inspectionId, pointData);
      setShowPointForm(false);
      loadInspection();
    } catch (err) {
      alert(`Error: ${err.message}`);
    }
  };

  const handleUpdatePoint = async (pointData) => {
    try {
      const inspectionId = Array.isArray(params.id) ? params.id[0] : params.id;
      await updateInspectionPoint(inspectionId, editingPoint._id, pointData);
      setEditingPoint(null);
      loadInspection();
    } catch (err) {
      alert(`Error: ${err.message}`);
    }
  };

  const handleAddDefect = async (pointId, defectData) => {
    try {
      await addDefect(pointId, defectData);
      setShowDefectForm(null);
      loadInspection();
    } catch (err) {
      alert(`Error: ${err.message}`);
    }
  };

  const handleAddMedia = async (pointId, mediaData) => {
    try {
      await addMedia(pointId, mediaData);
      setShowMediaUpload(null);
      loadInspection();
    } catch (err) {
      alert(`Error: ${err.message}`);
    }
  };

  const handleSubmitInspection = async () => {
    if (!confirm('Are you sure you want to submit this inspection? This action cannot be undone.')) {
      return;
    }

    try {
      const inspectionId = Array.isArray(params.id) ? params.id[0] : params.id;
      const submitted = await submitInspection(inspectionId);
      // Preserve bikeId if it's not in the response
      if (inspection && inspection.bikeId && !submitted.bikeId) {
        submitted.bikeId = inspection.bikeId;
      }
      setInspection(submitted);
      alert('Inspection submitted successfully!');
    } catch (err) {
      alert(`Error: ${err.message}`);
    }
  };

  if (loading) {
    return <div style={{ padding: '20px' }}>Loading inspection...</div>;
  }

  if (error) {
    return <div style={{ padding: '20px', color: 'red' }}>Error: {error}</div>;
  }

  if (!inspection) {
    return <div style={{ padding: '20px' }}>Inspection not found</div>;
  }

  const isSubmitted = inspection.status === 'submitted';
  const bikeInfo = inspection.bikeId;

  return (
    <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
      <Link 
        href={bikeInfo ? `/bikes/${bikeInfo._id}` : '/'} 
        style={{ color: '#0070f3', textDecoration: 'none', marginBottom: '20px', display: 'inline-block' }}
      >
        ← Back {bikeInfo ? 'to Bike' : 'to Bikes'}
      </Link>

      <div style={{ marginBottom: '20px' }}>
        <h1>Inspection Details</h1>
        {bikeInfo && (
          <p style={{ color: '#666' }}>
            Bike: {bikeInfo.make} {bikeInfo.model} ({bikeInfo.year})
          </p>
        )}
        <p style={{ color: '#666' }}>
          Status: <strong>{inspection.status}</strong>
          {inspection.decision && ` | Decision: ${inspection.decision}`}
        </p>
      </div>

      {isSubmitted && <InspectionResult inspection={inspection} />}

      {!isSubmitted && (
        <>
          <div style={{ marginBottom: '20px' }}>
            <button
              onClick={() => {
                setShowPointForm(!showPointForm);
                setEditingPoint(null);
              }}
              style={{
                padding: '10px 20px',
                backgroundColor: '#0070f3',
                color: 'white',
                border: 'none',
                borderRadius: '5px',
                cursor: 'pointer',
                marginRight: '10px'
              }}
            >
              {showPointForm ? 'Cancel' : 'Add Inspection Point'}
            </button>

            {inspection.points && inspection.points.length > 0 && (
              <button
                onClick={handleSubmitInspection}
                style={{
                  padding: '10px 20px',
                  backgroundColor: '#28a745',
                  color: 'white',
                  border: 'none',
                  borderRadius: '5px',
                  cursor: 'pointer'
                }}
              >
                Submit Inspection
              </button>
            )}
          </div>

          {showPointForm && (
            <InspectionPointForm
              onSubmit={handleAddPoint}
              onCancel={() => setShowPointForm(false)}
            />
          )}

          {editingPoint && (
            <InspectionPointForm
              initialData={editingPoint}
              onSubmit={handleUpdatePoint}
              onCancel={() => setEditingPoint(null)}
            />
          )}
        </>
      )}

      {inspection.points && inspection.points.length > 0 && (
        <div style={{ marginTop: '30px' }}>
          <h2>Inspection Points ({inspection.points.length})</h2>
          {inspection.points.map((point) => (
            <div
              key={point._id}
              style={{
                padding: '15px',
                border: '1px solid #ddd',
                borderRadius: '5px',
                marginBottom: '15px',
                backgroundColor: point.status === 'fail' ? '#fff3cd' : '#f8f9fa'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '10px' }}>
                <div>
                  <h3 style={{ margin: 0 }}>
                    {point.category} - {point.name}
                  </h3>
                  <div style={{ fontSize: '14px', color: '#666', marginTop: '5px' }}>
                    Status: <strong>{point.status}</strong>
                    {point.notes && ` | Notes: ${point.notes}`}
                  </div>
                </div>
                {!isSubmitted && (
                  <button
                    onClick={() => {
                      setEditingPoint(point);
                      setShowPointForm(false);
                    }}
                    style={{
                      padding: '5px 10px',
                      backgroundColor: '#6c757d',
                      color: 'white',
                      border: 'none',
                      borderRadius: '3px',
                      cursor: 'pointer',
                      fontSize: '12px'
                    }}
                  >
                    Edit
                  </button>
                )}
              </div>

              {point.defects && point.defects.length > 0 && (
                <div style={{ marginTop: '15px' }}>
                  <strong>Defects ({point.defects.length}):</strong>
                  <ul style={{ marginTop: '5px', paddingLeft: '20px' }}>
                    {point.defects.map((defect) => (
                      <li key={defect._id} style={{ marginBottom: '5px' }}>
                        <strong>{defect.type}</strong> ({defect.severity}) - {defect.description}
                        <span style={{ color: '#dc3545', marginLeft: '10px' }}>
                          ${defect.refurbCost.toFixed(2)}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {point.media && point.media.length > 0 && (
                <div style={{ marginTop: '15px' }}>
                  <strong>Media ({point.media.length}):</strong>
                  <div style={{ marginTop: '5px', display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                    {point.media.map((media) => (
                      <div key={media._id} style={{ fontSize: '12px', color: '#666' }}>
                        {media.type}: <a href={media.url} target="_blank" rel="noopener noreferrer">{media.url}</a>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {!isSubmitted && (
                <div style={{ marginTop: '15px', display: 'flex', gap: '10px' }}>
                  <button
                    onClick={() => setShowDefectForm(showDefectForm === point._id ? null : point._id)}
                    style={{
                      padding: '5px 10px',
                      backgroundColor: '#dc3545',
                      color: 'white',
                      border: 'none',
                      borderRadius: '3px',
                      cursor: 'pointer',
                      fontSize: '12px'
                    }}
                  >
                    {showDefectForm === point._id ? 'Cancel Defect' : 'Add Defect'}
                  </button>
                  <button
                    onClick={() => setShowMediaUpload(showMediaUpload === point._id ? null : point._id)}
                    style={{
                      padding: '5px 10px',
                      backgroundColor: '#17a2b8',
                      color: 'white',
                      border: 'none',
                      borderRadius: '3px',
                      cursor: 'pointer',
                      fontSize: '12px'
                    }}
                  >
                    {showMediaUpload === point._id ? 'Cancel Upload' : 'Upload Media'}
                  </button>
                </div>
              )}

              {!isSubmitted && showDefectForm === point._id && (
                <DefectForm
                  onSubmit={(defectData) => handleAddDefect(point._id, defectData)}
                  onCancel={() => setShowDefectForm(null)}
                />
              )}

              {!isSubmitted && showMediaUpload === point._id && (
                <MediaUpload
                  inspectionPointId={point._id}
                  onUpload={(mediaData) => handleAddMedia(point._id, mediaData)}
                />
              )}
            </div>
          ))}
        </div>
      )}

      {(!inspection.points || inspection.points.length === 0) && !isSubmitted && (
        <div style={{ padding: '20px', textAlign: 'center', color: '#666' }}>
          No inspection points yet. Add your first inspection point to get started.
        </div>
      )}
    </div>
  );
}
