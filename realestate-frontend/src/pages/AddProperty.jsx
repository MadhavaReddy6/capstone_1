import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axiosClient from '../api/axiosClient';

export default function AddProperty() {
  const navigate = useNavigate();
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
  const [imageFile, setImageFile] = useState(null);
  const [msg, setMsg] = useState('');

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const isPlot = form.propertyType === 'PLOT';

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axiosClient.post('/properties', {
        ...form,
        price: Number(form.price),
        bedrooms: isPlot ? 0 : Number(form.bedrooms || 0),
        bathrooms: isPlot ? 0 : Number(form.bathrooms || 0)
      });

      const created = res.data;

      if (imageFile && created?.id) {
        const fd = new FormData();
        fd.append('file', imageFile);
        await axiosClient.post(`/properties/${created.id}/upload`, fd, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
      }

      setMsg('Property added successfully ✅');
      setTimeout(() => navigate('/admin'), 800);
    } catch (err) {
      setMsg(err.response?.data || 'Failed to add property');
    }
  };

  return (
    <div className="page">
      <h1>Admin — Add Property</h1>
      {msg && <p className="success">{msg}</p>}

      <div className="card">
        <form onSubmit={handleSubmit}>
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
              <input name="location" placeholder="e.g. Benz Circle / MG Road"
                value={form.location} onChange={handleChange} required />
            </div>

            <div>
              <label>City *</label>
              <input name="city" placeholder="e.g. Vijayawada"
                value={form.city} onChange={handleChange} required />
            </div>

            <div>
              <label>{form.listingType === 'RENT' ? 'Monthly Rent (₹) *' : 'Sale Price (₹) *'}</label>
              <input name="price" type="number"
                placeholder={form.listingType === 'RENT' ? '15000' : '5500000'}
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
                Plot / Land selected — BHK fields hidden. Mention dimensions / survey number in description.
              </div>
            )}

            <div style={{ gridColumn: '1 / -1' }}>
              <label>Property Image (optional)</label>
              <input type="file" accept="image/*"
                onChange={(e) => setImageFile(e.target.files[0])} />
            </div>

            <div style={{ gridColumn: '1 / -1', marginTop: 8 }}>
              <button type="submit" style={{ width: '100%', padding: '14px', fontSize: '1rem' }}>
                ✅ Submit / Add Property
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}