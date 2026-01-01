'use client';

export default function InspectionResult({ inspection }) {
  if (!inspection || inspection.status !== 'submitted') {
    return null;
  }

  const decisionColor = inspection.decision === 'BUY' ? '#28a745' : '#dc3545';

  return (
    <div style={{
      padding: '20px',
      border: `2px solid ${decisionColor}`,
      borderRadius: '5px',
      marginTop: '20px',
      backgroundColor: '#f8f9fa'
    }}>
      <h2 style={{ color: decisionColor, marginTop: 0 }}>Inspection Results</h2>
      
      <div style={{ marginBottom: '15px' }}>
        <strong>Decision:</strong>{' '}
        <span style={{ 
          color: decisionColor, 
          fontWeight: 'bold',
          fontSize: '18px'
        }}>
          {inspection.decision}
        </span>
      </div>

      <div style={{ marginBottom: '15px' }}>
        <strong>Total Refurb Cost:</strong> ${inspection.totalRefurbCost?.toFixed(2) || '0.00'}
      </div>

      <div style={{ marginBottom: '15px' }}>
        <strong>Submitted At:</strong>{' '}
        {inspection.submittedAt ? new Date(inspection.submittedAt).toLocaleString() : 'N/A'}
      </div>

      <div>
        <strong>Summary:</strong>
        <p style={{ 
          marginTop: '10px', 
          padding: '10px', 
          backgroundColor: 'white',
          borderRadius: '3px',
          lineHeight: '1.6'
        }}>
          {inspection.summary}
        </p>
      </div>

      {inspection.decisionReasoning && (
        <div style={{ marginTop: '15px' }}>
          <strong>Reasoning:</strong>
          <p style={{ 
            marginTop: '5px', 
            padding: '10px', 
            backgroundColor: 'white',
            borderRadius: '3px',
            fontSize: '14px',
            color: '#666'
          }}>
            {inspection.decisionReasoning}
          </p>
        </div>
      )}
    </div>
  );
}
