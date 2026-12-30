import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axiosClient from '../api/axiosClient';

export default function AdminDashboard() {
  const [tab, setTab] = useState('dashboard');
  const [stats, setStats] = useState(null);
  const [customers, setCustomers] = useState([]);
  const [agents, setAgents] = useState([]);
  const [properties, setProperties] = useState([]);
  const [enquiries, setEnquiries] = useState([]);
  const [visits, setVisits] = useState([]);
  const [msg, setMsg] = useState('');

  const safeGet = async (url, fallback) => {
    try {
      const res = await axiosClient.get(url);
      return res.data;
    } catch {
      return fallback;
    }
  };

  const loadAll = async () => {
    const statsData = await safeGet('/admin/dashboard', {
      totalUsers: 0,
      totalCustomers: 0,
      totalAgents: 0,
      totalProperties: 0,
      totalEnquiries: 0,
      totalVisits: 0
    });
    setStats(statsData);

    setCustomers(await safeGet('/admin/customers', []));
    setAgents(await safeGet('/admin/agents', []));
    setProperties(await safeGet('/admin/properties', []));
    setEnquiries(await safeGet('/admin/enquiries', []));
    setVisits(await safeGet('/admin/visits', []));
  };

  useEffect(() => {
    loadAll();
  }, []);

  const toggleBlock = async (u, block) => {
    try {
      await axiosClient.put(`/admin/users/${u.id}/${block ? 'block' : 'unblock'}`);
      setMsg(`User ${u.name} ${block ? 'blocked' : 'unblocked'}`);
      loadAll();
    } catch {
      setMsg('Action failed');
    }
  };

  const approve = async (id) => {
    await axiosClient.put(`/admin/properties/${id}/approve`);
    setMsg('Property approved');
    loadAll();
  };

  const reject = async (id) => {
    await axiosClient.put(`/admin/properties/${id}/reject`);
    setMsg('Property rejected');
    loadAll();
  };

  const removeProperty = async (id) => {
    if (!window.confirm('Delete this property?')) return;
    try {
      await axiosClient.delete(`/properties/${id}`);
      setMsg('Property removed');
      loadAll();
    } catch {
      setMsg('Remove failed');
    }
  };

  const renderTable = (headers, rows) => (
    <div style={{ overflowX: 'auto' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', color: '#f8fafc' }}>
        <thead>
          <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.2)', textAlign: 'left' }}>
            {headers.map((h) => <th key={h} style={{ padding: 10 }}>{h}</th>)}
          </tr>
        </thead>
        <tbody>{rows}</tbody>
      </table>
    </div>
  );

  return (
    <div className="page">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1>Admin Dashboard</h1>
        {/* FIXED LINK -> /admin/add-property */}
        <Link to="/admin/add-property"><button>+ Add Property</button></Link>
      </div>
      {msg && <p className="success">{msg}</p>}

      {/* Tabs */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 20 }}>
        {[
          ['dashboard', 'Dashboard'],
          ['customers', 'Customers'],
          ['agents', 'Agents'],
          ['properties', 'Properties'],
          ['enquiries', 'Enquiries'],
          ['visits', 'Site Visits'],
          ['reports', 'Reports']
        ].map(([key, label]) => (
          <button key={key} onClick={() => setTab(key)}
            style={{ opacity: tab === key ? 1 : 0.6 }}>
            {label}
          </button>
        ))}
      </div>

      {/* Dashboard Tab */}
      {tab === 'dashboard' && stats && (
        <div className="grid">
          <div className="card"><h3>Total Users</h3><p className="price">{stats.totalUsers}</p></div>
          <div className="card"><h3>Customers</h3><p className="price">{stats.totalCustomers}</p></div>
          <div className="card"><h3>Agents</h3><p className="price">{stats.totalAgents}</p></div>
          <div className="card"><h3>Properties</h3><p className="price">{stats.totalProperties}</p></div>
          <div className="card"><h3>Enquiries</h3><p className="price">{stats.totalEnquiries}</p></div>
          <div className="card"><h3>Site Visits</h3><p className="price">{stats.totalVisits}</p></div>
        </div>
      )}

      {/* Customers Tab */}
      {tab === 'customers' && (
        <div className="card">
          <h2>Customer Management</h2>
          {customers.length === 0 ? <p>No customers found.</p> : renderTable(
            ['ID', 'Name', 'Email', 'Phone', 'Status', 'Action'],
            customers.map((u) => (
              <tr key={u.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
                <td style={{ padding: 10 }}>{u.id}</td>
                <td style={{ padding: 10 }}>{u.name}</td>
                <td style={{ padding: 10 }}>{u.email}</td>
                <td style={{ padding: 10 }}>{u.phone}</td>
                <td style={{ padding: 10 }}>
                  <span className="badge">{u.blocked ? 'BLOCKED' : 'ACTIVE'}</span>
                </td>
                <td style={{ padding: 10 }}>
                  {u.blocked ? (
                    <button onClick={() => toggleBlock(u, false)}>Unblock</button>
                  ) : (
                    <button className="danger" onClick={() => toggleBlock(u, true)}>Block</button>
                  )}
                </td>
              </tr>
            ))
          )}
        </div>
      )}

      {/* Agents Tab */}
      {tab === 'agents' && (
        <div className="card">
          <h2>Agent Management</h2>
          {agents.length === 0 ? <p>No agents found.</p> : renderTable(
            ['ID', 'Name', 'Email', 'Phone', 'Status', 'Action'],
            agents.map((u) => (
              <tr key={u.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
                <td style={{ padding: 10 }}>{u.id}</td>
                <td style={{ padding: 10 }}>{u.name}</td>
                <td style={{ padding: 10 }}>{u.email}</td>
                <td style={{ padding: 10 }}>{u.phone}</td>
                <td style={{ padding: 10 }}>
                  <span className="badge">{u.blocked ? 'BLOCKED' : 'ACTIVE'}</span>
                </td>
                <td style={{ padding: 10 }}>
                  {u.blocked ? (
                    <button onClick={() => toggleBlock(u, false)}>Unblock</button>
                  ) : (
                    <button className="danger" onClick={() => toggleBlock(u, true)}>Block</button>
                  )}
                </td>
              </tr>
            ))
          )}
        </div>
      )}

      {/* Properties Tab */}
      {tab === 'properties' && (
        <div className="card">
          <h2>Property Management</h2>
          {properties.length === 0 ? <p>No properties found.</p> : renderTable(
            ['ID', 'Title', 'Type', 'City', 'Price', 'Agent', 'Approval', 'Actions'],
            properties.map((p) => (
              <tr key={p.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
                <td style={{ padding: 10 }}>{p.id}</td>
                <td style={{ padding: 10 }}>{p.title}</td>
                <td style={{ padding: 10 }}>
                  {p.bedrooms > 0 ? `${p.bedrooms} BHK ` : ''}{p.propertyType} ({p.listingType})
                </td>
                <td style={{ padding: 10 }}>{p.city}</td>
                <td style={{ padding: 10 }}>₹{Number(p.price).toLocaleString()}</td>
                <td style={{ padding: 10 }}>{p.agent?.name}</td>
                <td style={{ padding: 10 }}>
                  <span className="badge">{p.approvalStatus || 'APPROVED'}</span>
                </td>
                <td style={{ padding: 10, display: 'flex', gap: 6 }}>
                  <button onClick={() => approve(p.id)}>Approve</button>
                  <button className="danger" onClick={() => reject(p.id)}>Reject</button>
                  <button className="danger" onClick={() => removeProperty(p.id)}>Remove</button>
                </td>
              </tr>
            ))
          )}
        </div>
      )}

      {/* Enquiries Tab */}
      {tab === 'enquiries' && (
        <div className="card">
          <h2>Enquiry Management</h2>
          {enquiries.length === 0 ? <p>No enquiries found.</p> : renderTable(
            ['ID', 'Property', 'Customer', 'Message', 'Status', 'Date'],
            enquiries.map((e) => (
              <tr key={e.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
                <td style={{ padding: 10 }}>{e.id}</td>
                <td style={{ padding: 10 }}>{e.property?.title}</td>
                <td style={{ padding: 10 }}>{e.customer?.name}</td>
                <td style={{ padding: 10 }}>{e.message}</td>
                <td style={{ padding: 10 }}><span className="badge">{e.status}</span></td>
                <td style={{ padding: 10 }}>{e.createdAt}</td>
              </tr>
            ))
          )}
        </div>
      )}

      {/* Visits Tab */}
      {tab === 'visits' && (
        <div className="card">
          <h2>Site Visit Management</h2>
          {visits.length === 0 ? <p>No site visits found.</p> : renderTable(
            ['ID', 'Property', 'Customer', 'Agent', 'Visit Date', 'Status'],
            visits.map((v) => (
              <tr key={v.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
                <td style={{ padding: 10 }}>{v.id}</td>
                <td style={{ padding: 10 }}>{v.property?.title}</td>
                <td style={{ padding: 10 }}>{v.customer?.name}</td>
                <td style={{ padding: 10 }}>{v.agent?.name}</td>
                <td style={{ padding: 10 }}>{v.visitDate}</td>
                <td style={{ padding: 10 }}><span className="badge">{v.status}</span></td>
              </tr>
            ))
          )}
        </div>
      )}

      {/* Reports Tab */}
      {tab === 'reports' && stats && (
        <div className="card">
          <h2>Reports & Analytics</h2>
          <p>Total users: <strong>{stats.totalUsers}</strong></p>
          <p>Customers: <strong>{stats.totalCustomers}</strong></p>
          <p>Agents: <strong>{stats.totalAgents}</strong></p>
          <p>Properties listed: <strong>{stats.totalProperties}</strong></p>
          <p>Enquiries received: <strong>{stats.totalEnquiries}</strong></p>
          <p>Site visits scheduled: <strong>{stats.totalVisits}</strong></p>
        </div>
      )}
    </div>
  );
}