import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './pages/Login';
import Signup from './pages/Signup';
import HomePage from './pages/HomePage';
import SearchPage from './pages/SearchPage';
import PropertyDetail from './pages/PropertyDetail';
import Wishlist from './pages/Wishlist';
import MyEnquiries from './pages/MyEnquiries';
import MyVisits from './pages/MyVisits';
import AgentDashboard from './pages/AgentDashboard';
import AdminDashboard from './pages/AdminDashboard';
import AddProperty from './pages/AddProperty';

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        {/* Public */}
        <Route path="/" element={<HomePage />} />
        <Route path="/search" element={<SearchPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/property/:id" element={<PropertyDetail />} />

        {/* Customer */}
        <Route path="/wishlist" element={
          <ProtectedRoute role="CUSTOMER"><Wishlist /></ProtectedRoute>
        } />
        <Route path="/my-enquiries" element={
          <ProtectedRoute role="CUSTOMER"><MyEnquiries /></ProtectedRoute>
        } />
        <Route path="/my-visits" element={
          <ProtectedRoute role="CUSTOMER"><MyVisits /></ProtectedRoute>
        } />

        {/* Agent */}
        <Route path="/agent" element={
          <ProtectedRoute role="AGENT"><AgentDashboard /></ProtectedRoute>
        } />

        {/* Admin */}
        <Route path="/admin" element={
          <ProtectedRoute role="ADMIN"><AdminDashboard /></ProtectedRoute>
        } />
        <Route path="/admin/add-property" element={
          <ProtectedRoute role="ADMIN"><AddProperty /></ProtectedRoute>
        } />
      </Routes>
    </BrowserRouter>
  );
}