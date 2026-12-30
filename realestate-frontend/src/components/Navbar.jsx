import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <Link to="/" className="brand">🏠 RealEstate</Link>
      <Link to="/search">Search</Link>

      {user?.role === 'CUSTOMER' && (
        <>
          <Link to="/wishlist">Wishlist</Link>
          <Link to="/my-enquiries">My Enquiries</Link>
          <Link to="/my-visits">My Visits</Link>
        </>
      )}

      {user?.role === 'AGENT' && (
        <Link to="/agent">Agent Dashboard</Link>
      )}

      {user?.role === 'ADMIN' && (
        <Link to="/admin">Admin</Link>
      )}

      <div className="spacer" />
      {user ? (
        <>
          <span>{user.name} ({user.role})</span>
          <button onClick={handleLogout} className="danger">Logout</button>
        </>
      ) : (
        <>
          <Link to="/login">Login</Link>
          <Link to="/signup">Signup</Link>
        </>
      )}
    </nav>
  );
}