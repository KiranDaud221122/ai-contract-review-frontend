import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getUserContracts } from '../services/api';

export default function Dashboard() {
  const [contracts, setContracts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchContracts = async () => {
      try {
        const res = await getUserContracts();
        setContracts(res.data || []);
      } catch (err) {
        setError('Failed to load contracts');
      } finally {
        setLoading(false);
      }
    };

    fetchContracts();
  }, []);

  return (
    <div>
      <h1 className="text-4xl font-bold mb-8 text-center">Your Dashboard</h1>

      <div className="text-center mb-8">
        <Link
          to="/upload"
          className="inline-block px-8 py-4 bg-emerald-600 text-white rounded-xl text-lg font-semibold hover:bg-emerald-700"
        >
          Upload New Contract
        </Link>
      </div>

      {loading && <p className="text-center">Loading your contracts...</p>}
      {error && <p className="text-red-600 text-center">{error}</p>}

      {!loading && !error && (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {contracts.length === 0 ? (
            <p className="text-center col-span-full text-gray-600">
              No contracts uploaded yet. Start by uploading one!
            </p>
          ) : (
            contracts.map((contract) => (
              <div key={contract.contractId} className="bg-white p-6 rounded-xl shadow">
                <h3 className="font-semibold text-lg mb-2">{contract.originalFileName}</h3>
                <p className="text-sm text-gray-600 mb-4">
                  Uploaded: {new Date(contract.uploadDate).toLocaleDateString()}
                </p>
                <Link
                  to={`/review/${contract.contractId}`}
                  className="text-emerald-600 hover:underline"
                >
                  View AI Review →
                </Link>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}