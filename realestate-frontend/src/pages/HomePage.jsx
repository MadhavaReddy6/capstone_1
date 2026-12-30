import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axiosClient from '../api/axiosClient';

export default function HomePage() {
  const [featured, setFeatured] = useState([]);

  useEffect(() => {
    axiosClient.get('/properties').then((res) => {
      setFeatured(res.data.slice(0, 6));
    });
  }, []);

  return (
    <div className="page">
      <div className="card" style={{ textAlign: 'center', padding: '40px 20px' }}>
        <h1>Find Your Dream Home in Vijayawada & Beyond</h1>
        <p style={{ color: '#cbd5e1', marginTop: 10 }}>
          Buy or Rent apartments, villas, houses & plots directly from trusted agents.
        </p>
        <div style={{ marginTop: 20 }}>
          <Link to="/search"><button>🔍 Search Properties</button></Link>
        </div>
      </div>

      <h2>Featured Properties</h2>
      <div className="grid">
        {featured.map((p) => (
          <div key={p.id} className="card">
            {p.imageUrl ? (
              <img src={`http://localhost:8085${p.imageUrl}`} alt={p.title}
                style={{ width: '100%', height: 160, objectFit: 'cover', borderRadius: 10, marginBottom: 10 }} />
            ) : (
              <div style={{ width: '100%', height: 160, borderRadius: 10, marginBottom: 10, background: '#334155' }} />
            )}
            <h3>{p.title}</h3>
            <p style={{ color: '#94a3b8' }}>{p.location}, {p.city}</p>
            <p className="price">₹{Number(p.price).toLocaleString()}</p>
            <Link to={`/property/${p.id}`}><button>View Details</button></Link>
          </div>
        ))}
      </div>
    </div>
  );
}