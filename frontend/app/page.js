'use client';

import { useState } from 'react';
import BikeList from '../components/BikeList';
import CreateBikeForm from '../components/CreateBikeForm';

export default function Home() {
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const handleBikeCreated = () => {
    setRefreshTrigger(prev => prev + 1);
  };

  return (
    <div>
      <CreateBikeForm onBikeCreated={handleBikeCreated} />
      <BikeList refreshTrigger={refreshTrigger} />
    </div>
  );
}
