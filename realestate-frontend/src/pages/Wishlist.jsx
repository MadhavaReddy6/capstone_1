import { useState } from 'react';
import { Link } from 'react-router-dom';
import { getWishlist, toggleWishlist } from '../utils/wishlist';

export default function Wishlist() {
  const [items, setItems] = useState(getWishlist());

  const remove = (p) => {
    const updated = toggleWishlist(p);
    setItems(updated);
  };

  return (
    <div className="page">
      <h1>❤️ My Wishlist</h1>
      {items.length === 0 && <p>No saved properties yet.</p>}
      <div className="grid">
        {items.map((p) => (
          <div key={p.id} className="card">
            {p.imageUrl && (
              <img src={`http://localhost:8085${p.imageUrl}`} alt={p.title}
                style={{ width: '100%', height: 150, objectFit: 'cover', borderRadius: 10, marginBottom: 10 }} />
            )}
            <h3>{p.title}</h3>
            <p>{p.city} — {p.location}</p>
            <p className="price">₹{Number(p.price).toLocaleString()}</p>
            <div style={{ display: 'flex', gap: 10 }}>
              <Link to={`/property/${p.id}`}><button>View</button></Link>
              <button className="danger" onClick={() => remove(p)}>Remove</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}