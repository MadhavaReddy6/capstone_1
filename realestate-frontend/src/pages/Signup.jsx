import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Signup() {
  const { signup } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: '', email: '', password: '', phone: '', role: 'CUSTOMER'
  });
  const [error, setError] = useState('');

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await signup(form);
      navigate('/');
    } catch (err) {
      setError(err.response?.data || 'Signup failed');
    }
  };

  return (
    <div style={{ maxWidth: 400, margin: '40px auto' }}>
      <h2>Signup</h2>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <form onSubmit={handleSubmit}>
        {['name', 'email', 'password', 'phone'].map((field) => (
          <input key={field} name={field} placeholder={field}
            type={field === 'password' ? 'password' : 'text'}
            value={form[field]} onChange={handleChange} required
            style={{ display: 'block', width: '100%', marginBottom: 10, padding: 8 }} />
        ))}
        <select name="role" value={form.role} onChange={handleChange}
          style={{ display: 'block', width: '100%', marginBottom: 10, padding: 8 }}>
          <option value="CUSTOMER">Customer</option>
          <option value="AGENT">Agent</option>
        </select>
        <button type="submit" style={{ width: '100%', padding: 10 }}>Signup</button>
      </form>
      <p>Already have account? <Link to="/login">Login</Link></p>
    </div>
  );
}