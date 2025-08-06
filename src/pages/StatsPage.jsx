import React, { useState, useEffect } from 'react';
import StatsTable from '../components/StatsTable';

export default function StatsPage() {
  const [data, setData] = useState([]);

  useEffect(() => {
    const stored = localStorage.getItem('urlStats');
    if (stored) setData(JSON.parse(stored));
  }, []);

  return (
    <>
      <h2>URL Click Statistics</h2>
      <StatsTable stats={data} />
    </>
  );
}
