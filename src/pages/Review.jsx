import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { getReview } from '../services/api';

export default function Review() {
  const { contractId } = useParams();
  const [review, setReview] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchReview = async () => {
      try {
        const res = await getReview(contractId);
        setReview(res.data);
      } catch (err) {
        setError('Failed to load review');
      } finally {
        setLoading(false);
      }
    };
    fetchReview();
  }, [contractId]);

  if (loading) return <p className="text-center text-xl mt-20">Loading AI review...</p>;
  if (error) return <p className="text-red-600 text-center text-xl mt-20">{error}</p>;
  if (!review) return <p className="text-center text-xl mt-20">Review not found</p>;

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-8 text-center">AI Review: {review.originalFileName}</h1>

      <div className="bg-white p-8 rounded-xl shadow-lg space-y-10">
        <section>
          <h2 className="text-2xl font-semibold mb-4 text-emerald-700">Summary</h2>
          <p className="text-gray-700">{review.summary || 'No summary available'}</p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4 text-emerald-700">Key Clauses</h2>
          <ul className="list-disc pl-6 space-y-2">
            {review.keyClauses?.length ? (
              review.keyClauses.map((c, i) => <li key={i}>{c}</li>)
            ) : (
              <li>No key clauses found</li>
            )}
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4 text-red-700">Risks & Issues</h2>
          <ul className="list-disc pl-6 space-y-2">
            {review.risksAndIssues?.length ? (
              review.risksAndIssues.map((r, i) => <li key={i} className="text-red-700">{r}</li>)
            ) : (
              <li>No risks detected</li>
            )}
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4 text-emerald-700">Recommendations</h2>
          <ul className="list-disc pl-6 space-y-2">
            {review.recommendations?.length ? (
              review.recommendations.map((r, i) => <li key={i}>{r}</li>)
            ) : (
              <li>No recommendations</li>
            )}
          </ul>
        </section>

        <p className="text-sm text-gray-500 text-center">
          Reviewed: {new Date(review.reviewedAt).toLocaleString()}
        </p>
      </div>
    </div>
  );
}