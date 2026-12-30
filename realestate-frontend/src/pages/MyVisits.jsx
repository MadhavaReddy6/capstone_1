import { useEffect, useState } from 'react';
import axiosClient from '../api/axiosClient';

export default function MyVisits() {
  const [visits, setVisits] = useState([]);

  useEffect(() => {
    axiosClient.get('/visits/my').then((res) => setVisits(res.data));
  }, []);

  return (
    <div className="page">
      <h1>My Site Visits</h1>
      {visits.length === 0 && <p>No visits scheduled.</p>}
      <div className="grid">
        {visits.map((v) => (
          <div key={v.id} className="card">
            <h3>{v.property?.title}</h3>
            <p>Agent: {v.agent?.name} ({v.agent?.phone})</p>
            <p>Date: {v.visitDate}</p>
            <span className="badge">Status: {v.status}</span>
          </div>
        ))}
      </div>
    </div>
  );
}