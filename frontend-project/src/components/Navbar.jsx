import { NavLink, useNavigate } from 'react-router-dom';

export default function Navbar({ username, onLogout }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    onLogout();
    navigate('/');
  };

  const linkClass = ({ isActive }) =>
    `px-4 py-2 rounded-lg text-sm font-medium transition ${
      isActive
        ? 'bg-white text-blue-600 shadow'
        : 'text-white hover:bg-blue-500'
    }`;

  return (
    <nav className="bg-blue-700 shadow-lg">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-2">
            <span className="text-white font-bold text-lg">SalesPro Ltd</span>
          </div>
          <div className="flex items-center space-x-2 overflow-x-auto">
            <NavLink to="/customers" className={linkClass}>Customers</NavLink>
            <NavLink to="/products" className={linkClass}>Products</NavLink>
            <NavLink to="/sales" className={linkClass}>Sales</NavLink>
            <NavLink to="/reports" className={linkClass}>Reports</NavLink>
          </div>
          <div className="flex items-center space-x-3">
            <span className="text-blue-200 text-sm">{username}</span>
            <button
              onClick={handleLogout}
              className="bg-red-500 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-red-600 transition"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
