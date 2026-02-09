import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function Navbar() {
  const { isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <nav className="bg-gray-900 text-white shadow">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold">
          Contract Review
        </Link>

        <div className="flex items-center gap-6">
          {isAuthenticated ? (
            <>
              <Link to="/dashboard" className="hover:text-emerald-400">Dashboard</Link>
              <Link to="/upload" className="hover:text-emerald-400">Upload</Link>
              <button
                onClick={() => { logout(); navigate('/login'); }}
                className="bg-red-600 px-4 py-2 rounded hover:bg-red-700"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="hover:text-emerald-400">Login</Link>
              <Link to="/register" className="bg-emerald-600 px-4 py-2 rounded hover:bg-emerald-700">
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}