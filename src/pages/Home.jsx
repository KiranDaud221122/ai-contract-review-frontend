import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Home() {
  const { isAuthenticated } = useAuth();

  return (
    <div className="text-center py-20">
      <h1 className="text-5xl font-bold mb-6">AI Contract Review Manager</h1>
      <p className="text-xl mb-12 max-w-3xl mx-auto">
        Upload contracts → Get instant AI analysis: clauses, risks, recommendations.
      </p>

      <div className="flex justify-center gap-6">
        {isAuthenticated ? (
          <Link to="/upload" className="px-8 py-4 bg-emerald-600 text-white rounded-xl text-lg font-bold hover:bg-emerald-700">
            Upload Contract
          </Link>
        ) : (
          <>
            <Link to="/register" className="px-8 py-4 bg-emerald-600 text-white rounded-xl text-lg font-bold hover:bg-emerald-700">
              Get Started
            </Link>
            <Link to="/login" className="px-8 py-4 border-2 border-emerald-600 text-emerald-600 rounded-xl text-lg font-bold hover:bg-emerald-50">
              Login
            </Link>
          </>
        )}
      </div>
    </div>
  );
}