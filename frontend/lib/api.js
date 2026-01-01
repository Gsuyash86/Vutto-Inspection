const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

// Bike APIs
export const createBike = async (bikeData) => {
  const response = await fetch(`${API_BASE_URL}/bikes`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(bikeData),
  });
  
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'Failed to create bike');
  }
  
  return response.json();
};

export const getBikes = async () => {
  const response = await fetch(`${API_BASE_URL}/bikes`);
  
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'Failed to fetch bikes');
  }
  
  return response.json();
};

export const getBikeById = async (id) => {
  const response = await fetch(`${API_BASE_URL}/bikes/${id}`);
  
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'Failed to fetch bike');
  }
  
  return response.json();
};

// Inspection APIs
export const createInspection = async (bikeId) => {
  const response = await fetch(`${API_BASE_URL}/inspections`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ bikeId }),
  });
  
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'Failed to create inspection');
  }
  
  return response.json();
};

export const getInspectionById = async (id) => {
  const response = await fetch(`${API_BASE_URL}/inspections/${id}`);
  
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'Failed to fetch inspection');
  }
  
  return response.json();
};

export const addInspectionPoint = async (inspectionId, pointData) => {
  const response = await fetch(`${API_BASE_URL}/inspections/${inspectionId}/points`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(pointData),
  });
  
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'Failed to add inspection point');
  }
  
  return response.json();
};

export const updateInspectionPoint = async (inspectionId, pointId, pointData) => {
  const response = await fetch(`${API_BASE_URL}/inspections/${inspectionId}/points/${pointId}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(pointData),
  });
  
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'Failed to update inspection point');
  }
  
  return response.json();
};

export const addDefect = async (pointId, defectData) => {
  const response = await fetch(`${API_BASE_URL}/inspections/points/${pointId}/defects`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(defectData),
  });
  
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'Failed to add defect');
  }
  
  return response.json();
};

export const addMedia = async (pointId, mediaData) => {
  const response = await fetch(`${API_BASE_URL}/inspections/points/${pointId}/media`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(mediaData),
  });
  
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'Failed to add media');
  }
  
  return response.json();
};

export const submitInspection = async (inspectionId) => {
  const response = await fetch(`${API_BASE_URL}/inspections/${inspectionId}/submit`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
  });
  
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'Failed to submit inspection');
  }
  
  return response.json();
};
