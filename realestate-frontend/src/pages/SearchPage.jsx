import { useState } from 'react';
import { Link } from 'react-router-dom';
import axiosClient from '../api/axiosClient';

export default function SearchPage() {
  const [filters, setFilters] = useState({
    city: 'Vijayawada',
    bedrooms: '',
    listingType: '',
    propertyType: '',
    minPrice: '',
    maxPrice: '',
    sortBy: ''
  });
  const [results, setResults] = useState([]);
  const [searched, setSearched] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setFilters({ ...filters, [e.target.name]: e.target.value });

  const handleSearch = async (e) => {
    if (e) e.preventDefault();
    setLoading(true);
    try {
      const params = {};
      Object.entries(filters).forEach(([k, v]) => {
        if (v !== '' && v !== null && v !== undefined) params[k] = v;
      });
      const res = await axiosClient.get('/properties/search', { params });
      setResults(res.data);
      setSearched(true);
    } catch (err) {
      console.error('Search failed', err);
      setResults([]);
      setSearched(true);
    } finally {
      setLoading(false);
    }
  };

  const resetFilters = () => {
    setFilters({
      city: '',
      bedrooms: '',
      listingType: '',
      propertyType: '',
      minPrice: '',
      maxPrice: '',
      sortBy: ''
    });
    setResults([]);
    setSearched(false);
  };

  return (
    <div className="page">
      <h1>Find Your Dream Property</h1>

      {/* Search Form */}
      <div className="card">
        <form onSubmit={handleSearch}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 14 }}>
            <div>
              <label>City</label>
              <input name="city" placeholder="e.g. Vijayawada" value={filters.city} onChange={handleChange} />
            </div>

            <div>
              <label>Bedrooms (BHK)</label>
              <select name="bedrooms" value={filters.bedrooms} onChange={handleChange}>
                <option value="">Any</option>
                <option value="1">1 BHK</option>
                <option value="2">2 BHK</option>
                <option value="3">3 BHK</option>
                <option value="4">4 BHK</option>
              </select>
            </div>

            <div>
              <label>Listing Type</label>
              <select name="listingType" value={filters.listingType} onChange={handleChange}>
                <option value="">Any</option>
                <option value="RENT">Rent</option>
                <option value="SALE">Sale</option>
              </select>
            </div>

            <div>
              <label>Property Type</label>
              <select name="propertyType" value={filters.propertyType} onChange={handleChange}>
                <option value="">Any</option>
                <option value="APARTMENT">Apartment</option>
                <option value="HOUSE">House</option>
                <option value="VILLA">Villa</option>
                <option value="PLOT">Plot</option>
              </select>
            </div>

            <div>
              <label>Min Price (₹)</label>
              <input name="minPrice" type="number" placeholder="e.g. 5000" value={filters.minPrice} onChange={handleChange} />
            </div>

            <div>
              <label>Max Price (₹)</label>
              <input name="maxPrice" type="number" placeholder="e.g. 20000" value={filters.maxPrice} onChange={handleChange} />
            </div>

            <div>
              <label>Sort By Price</label>
              <select name="sortBy" value={filters.sortBy} onChange={handleChange}>
                <option value="">Default</option>
                <option value="priceAsc">Low → High</option>
                <option value="priceDesc">High → Low</option>
              </select>
            </div>
          </div>

          <div style={{ display: 'flex', gap: 12, marginTop: 16 }}>
            <button type="submit" style={{ flex: 1 }}>🔍 Search Properties</button>
            <button type="button" className="danger" onClick={resetFilters}>Reset</button>
          </div>
        </form>
      </div>

      {/* Results */}
      {loading && <p>Searching...</p>}

      {searched && !loading && results.length === 0 && (
        <div className="card">
          <p className="error">No properties found matching your criteria.</p>
        </div>
      )}

      {results.length > 0 && (
        <>
          <h2>Results ({results.length})</h2>
          <div className="grid">
            {results.map((p) => (
              <div key={p.id} className="card">
                {p.imageUrl ? (
                  <img
                    src={`http://localhost:8085${p.imageUrl}`}
                    alt={p.title}
                    style={{ width: '100%', height: 180, objectFit: 'cover', borderRadius: 12, marginBottom: 12 }}
                  />
                ) : (
                  <div style={{
                    width: '100%', height: 180, borderRadius: 12, marginBottom: 12,
                    background: 'linear-gradient(135deg, #334155, #1e293b)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: '#94a3b8', fontWeight: 600
                  }}>
                    No Image
                  </div>
                )}

                <h3>{p.title}</h3>
                <p style={{ color: '#94a3b8', marginBottom: 8 }}>{p.location}, {p.city}</p>

                <div style={{ marginBottom: 10 }}>
                  <span className="badge">{p.bedrooms} BHK</span>
                  <span className="badge">{p.propertyType}</span>
                  <span className="badge">{p.listingType}</span>
                </div>

                <p className="price">₹{Number(p.price).toLocaleString()}</p>
                <p style={{ marginBottom: 12, color: '#cbd5e1' }}>
                  Agent: {p.agent?.name} ({p.agent?.phone})
                </p>

                <Link to={`/property/${p.id}`}>
                  <button style={{ width: '100%' }}>View Details</button>
                </Link>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}