import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axiosClient from '../api/axiosClient';
import { useAuth } from '../context/AuthContext';
import { isWishlisted, toggleWishlist } from '../utils/wishlist';

export default function PropertyDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [property, setProperty] = useState(null);
  const [message, setMessage] = useState('');
  const [visitDate, setVisitDate] = useState('');
  const [statusMsg, setStatusMsg] = useState('');
  const [wish, setWish] = useState(false);

  useEffect(() => {
    axiosClient.get(`/properties/${id}`).then((res) => {
      setProperty(res.data);
      setWish(isWishlisted(Number(id)));
    });
  }, [id]);

  const handleWishlist = () => {
    if (!property) return;
    const updated = toggleWishlist(property);
    setWish(updated.some((p) => p.id === property.id));
  };

  const sendEnquiry = async () => {
    if (!user) return navigate('/login');
    try {
      await axiosClient.post('/enquiries', { propertyId: id, message });
      setStatusMsg('Enquiry sent successfully ✅');
      setMessage('');
    } catch {
      setStatusMsg('Failed to send enquiry');
    }
  };

  const scheduleVisit = async () => {
    if (!user) return navigate('/login');
    try {
      await axiosClient.post('/visits', { propertyId: id, visitDate });
      setStatusMsg('Site visit scheduled ✅');
      setVisitDate('');
    } catch {
      setStatusMsg('Failed to schedule visit');
    }
  };

  if (!property) return <p style={{ padding: 20 }}>Loading...</p>;

  return (
    <div className="page">
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <h1>{property.title}</h1>
          {user?.role === 'CUSTOMER' && (
            <button onClick={handleWishlist} className={wish ? 'danger' : ''}>
              {wish ? '💔 Remove Wishlist' : '❤️ Add to Wishlist'}
            </button>
          )}
        </div>

        {property.imageUrl && (
          <img src={`http://localhost:8085${property.imageUrl}`} alt={property.title}
            style={{ width: '100%', maxHeight: 360, objectFit: 'cover', borderRadius: 12, margin: '12px 0' }} />
        )}

        <p>{property.description}</p>
        <p><strong>City:</strong> {property.city} — {property.location}</p>
        <p className="price">₹{Number(property.price).toLocaleString()}</p>
        <p><strong>Type:</strong> {property.bedrooms} BHK {property.propertyType} ({property.listingType})</p>
        <p><strong>Agent:</strong> {property.agent?.name} ({property.agent?.phone})</p>

        {statusMsg && <p className="success">{statusMsg}</p>}

        {user?.role === 'CUSTOMER' && (
          <>
            <h3 style={{ marginTop: 20 }}>Send Enquiry</h3>
            <textarea rows={3} placeholder="Your message..." value={message}
              onChange={(e) => setMessage(e.target.value)} />
            <button onClick={sendEnquiry}>Send Enquiry</button>

            <h3 style={{ marginTop: 20 }}>Schedule Site Visit</h3>
            <input type="datetime-local" value={visitDate}
              onChange={(e) => setVisitDate(e.target.value)} />
            <button onClick={scheduleVisit}>Schedule Visit</button>
          </>
        )}
      </div>
    </div>
  );
}