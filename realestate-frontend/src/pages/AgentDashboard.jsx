import { useEffect, useState } from 'react';
import axiosClient from '../api/axiosClient';

export default function AgentDashboard() {
  const [properties, setProperties] = useState([]);
  const [visits, setVisits] = useState([]);
  const [selectedFiles, setSelectedFiles] = useState({});
  const [form, setForm] = useState({
    title: '',
    description: '',
    location: '',
    city: 'Vijayawada',
    price: '',
    bedrooms: '',
    bathrooms: '',
    propertyType: 'APARTMENT',
    listingType: 'RENT'
  });
  const [msg, setMsg] = useState('');

  const loadData = async () => {
    try {
      const pRes = await axiosClient.get('/properties/my');
      setProperties(pRes.data);
      const vRes = await axiosClient.get('/visits/agent');
      setVisits(vRes.data);
    } catch {
      setMsg('Failed to load data');
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const isPlot = form.propertyType === 'PLOT';

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      await axiosClient.post('/properties', {
        ...form,
        price: Number(form.price),
        bedrooms: isPlot ? 0 : Number(form.bedrooms || 0),
        bathrooms: isPlot ? 0 : Number(form.bathrooms || 0)
      });
      setMsg('Property added successfully ✅');
      setForm({
        ...form,
        title: '',
        description: '',
        location: '',
        price: '',
        bedrooms: '',
        bathrooms: ''
      });
      loadData();
    } catch (err) {
      setMsg(err.response?.data || 'Failed to add property');
    }
  };

  const handleFileChange = (id, file) => {
    setSelectedFiles({ ...selectedFiles, [id]: file });
  };

  const handleUpload = async (id) => {
    const file = selectedFiles[id];
    if (!file) {
      alert('Please choose a file first');
      return;
    }
    const formData = new FormData();
    formData.append('file', file);

    try {
      await axiosClient.post(`/properties/${id}/upload`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setMsg('Image uploaded successfully ✅');
      setSelectedFiles({ ...selectedFiles, [id]: null });
      loadData();
    } catch {
      setMsg('Image upload failed');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this property?')) return;
    try {
      await axiosClient.delete(`/properties/${id}`);
      setMsg('Property deleted');
      loadData();
    } catch {
      setMsg('Delete failed');
    }
  };

  return (
    <div className="page">
      <h1>Agent / Admin Dashboard</h1>
      {msg && <p className="success">{msg}</p>}

      {/* Smart Add Property Form */}
      <div className="card">
        <h2>Add Property (House / Apartment / Villa / Plot / Land)</h2>
        <form onSubmit={handleCreate}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px 18px' }}>

            <div style={{ gridColumn: '1 / -1' }}>
              <label>Property Name / Title *</label>
              <input name="title" placeholder="e.g. 2BHK Luxury Apartment / 200 sq.yd Plot"
                value={form.title} onChange={handleChange} required />
            </div>

            <div style={{ gridColumn: '1 / -1' }}>
              <label>Description / Amenities</label>
              <input name="description" placeholder="e.g. Gated community, parking, lift, near Benz Circle"
                value={form.description} onChange={handleChange} />
            </div>

            <div>
              <label>Property Category *</label>
              <select name="propertyType" value={form.propertyType} onChange={handleChange}>
                <option value="APARTMENT">Apartment</option>
                <option value="HOUSE">Independent House</option>
                <option value="VILLA">Villa / Duplex</option>
                <option value="PLOT">Plot / Land</option>
              </select>
            </div>

            <div>
              <label>Purpose *</label>
              <select name="listingType" value={form.listingType} onChange={handleChange}>
                <option value="RENT">For Rent</option>
                <option value="SALE">For Sale</option>
              </select>
            </div>

            <div>
              <label>Location / Area *</label>
              <input name="location" placeholder="e.g. Benz Circle / MG Road / Auto Nagar"
                value={form.location} onChange={handleChange} required />
            </div>

            <div>
              <label>City *</label>
              <input name="city" placeholder="e.g. Vijayawada / Guntur"
                value={form.city} onChange={handleChange} required />
            </div>

            <div>
              <label>{form.listingType === 'RENT' ? 'Monthly Rent (₹) *' : 'Sale Price (₹) *'}</label>
              <input name="price" type="number" placeholder={form.listingType === 'RENT' ? '15000' : '5500000'}
                value={form.price} onChange={handleChange} required />
            </div>

            {!isPlot && (
              <>
                <div>
                  <label>BHK Type *</label>
                  <select name="bedrooms" value={form.bedrooms} onChange={handleChange}>
                    <option value="">Select BHK</option>
                    <option value="1">1 BHK</option>
                    <option value="2">2 BHK</option>
                    <option value="3">3 BHK</option>
                    <option value="4">4 BHK</option>
                    <option value="5">5+ BHK</option>
                  </select>
                </div>

                <div>
                  <label>Bathrooms</label>
                  <input name="bathrooms" type="number" placeholder="e.g. 2"
                    value={form.bathrooms} onChange={handleChange} />
                </div>
              </>
            )}

            {isPlot && (
              <div style={{ gridColumn: '1 / -1', color: '#94a3b8', fontSize: '0.9rem' }}>
                Plot / Land selected — BHK fields are not needed. Mention dimensions / survey number in description.
              </div>
            )}

            <div style={{ gridColumn: '1 / -1', marginTop: 8 }}>
              <button type="submit" style={{ width: '100%', padding: '14px', fontSize: '1rem' }}>
                ✅ Submit / Add Property
              </button>
            </div>
          </div>
        </form>
      </div>

      {/* My Properties */}
      <div className="card">
        <h2>My Properties</h2>
        {properties.length === 0 && <p>No properties added yet.</p>}
        <div className="grid">
          {properties.map((p) => (
            <div key={p.id} className="card" style={{ marginBottom: 0 }}>
              {p.imageUrl ? (
                <img
                  src={`http://localhost:8085${p.imageUrl}`}
                  alt={p.title}
                  style={{ width: '100%', height: 160, objectFit: 'cover', borderRadius: 10, marginBottom: 10 }}
                />
              ) : (
                <div style={{
                  width: '100%', height: 160, borderRadius: 10, marginBottom: 10,
                  background: '#334155', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#94a3b8'
                }}>No Image</div>
              )}

              <h3>{p.title}</h3>
              <p style={{ color: '#94a3b8' }}>{p.location}, {p.city}</p>
              <div style={{ margin: '8px 0' }}>
                {p.bedrooms > 0 && <span className="badge">{p.bedrooms} BHK</span>}
                <span className="badge">{p.propertyType}</span>
                <span className="badge">{p.listingType}</span>
              </div>
              <p className="price">₹{Number(p.price).toLocaleString()}</p>

              <input
                type="file"
                onChange={(e) => handleFileChange(p.id, e.target.files[0])}
                style={{ marginBottom: 8 }}
              />
              <div style={{ display: 'flex', gap: 10 }}>
                <button onClick={() => handleUpload(p.id)}>Upload Image</button>
                <button className="danger" onClick={() => handleDelete(p.id)}>Delete</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scheduled Visits */}
      <div className="card">
        <h2>Scheduled Visits</h2>
        {visits.length === 0 && <p>No visits scheduled yet.</p>}
        {visits.map((v) => (
          <div key={v.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.1)', padding: '10px 0' }}>
            <strong>{v.property?.title}</strong> — Customer: {v.customer?.name} ({v.customer?.phone})
            — Date: {v.visitDate} — Status: <span className="badge">{v.status}</span>
          </div>
        ))}
      </div>
    </div>
  );
}