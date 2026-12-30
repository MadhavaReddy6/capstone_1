import { useEffect, useState } from 'react';
import axiosClient from '../api/axiosClient';

export default function MyEnquiries() {
  const [enquiries, setEnquiries] = useState([]);

  useEffect(() => {
    axiosClient.get('/enquiries/my').then((res) => setEnquiries(res.data));
  }, []);

  return (
    <div className="page">
      <h1>📩 My Enquiries</h1>
      {enquiries.length === 0 && <p>No enquiries yet.</p>}
      <div className="grid">
        {enquiries.map((e) => (
          <div key={e.id} className="card">
            <h3>{e.property?.title}</h3>
            <p style={{ color: '#94a3b8' }}>{e.property?.city} — ₹{Number(e.property?.price || 0).toLocaleString()}</p>
            <p style={{ margin: '10px 0' }}>💬 {e.message}</p>
            <span className="badge">Status: {e.status}</span>
            <p style={{ fontSize: '0.85rem', color: '#94a3b8', marginTop: 8 }}>
              Agent: {e.property?.agent?.name} ({e.property?.agent?.phone})
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}