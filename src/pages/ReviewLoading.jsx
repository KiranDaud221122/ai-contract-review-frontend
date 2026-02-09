// src/pages/ReviewLoading.jsx
import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getReview } from '../services/api';

export default function ReviewLoading() {
  const { contractId } = useParams();
  const navigate = useNavigate();

  const [status, setStatus] = useState('processing');
  const [message, setMessage] = useState('AI is analyzing your contract...');

  const funnyMessages = [
    "The AI is reading your contract like a gripping novel... 📖",
    "Brewing insights... no legal jargon was harmed ☕",
    "Scanning clauses, hunting sneaky risks... 🔍",
    "Teaching the AI to speak fluent legalese... 🤓",
    "Almost done! Double-checking every comma... 📝",
    "Your contract is getting VIP treatment... 🎩✨",
  ];

  useEffect(() => {
    let pollInterval;

    const checkReview = async () => {
      try {
        const res = await getReview(contractId);
        const data = res.data;

        if (data && data.status === 'COMPLETED') {
          setStatus('completed');
          setMessage('Review ready!');
          // Redirect to dashboard after short delay
          setTimeout(() => navigate('/dashboard'), 1500);
        } else {
          // Still processing - update funny message
          setMessage(funnyMessages[Math.floor(Math.random() * funnyMessages.length)]);
        }
      } catch (err) {
        if (err.response?.status === 404) {
          // Normal - review not ready yet
          setMessage(funnyMessages[Math.floor(Math.random() * funnyMessages.length)]);
        } else {
          setStatus('error');
          setMessage('Something went wrong. Try refreshing.');
        }
      }
    };

    checkReview(); // First check immediately
    pollInterval = setInterval(checkReview, 5000); // Poll every 5 seconds

    return () => clearInterval(pollInterval);
  }, [contractId, navigate]);

  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center px-4">
      {status === 'processing' && (
        <>
          <div className="relative w-32 h-32 mb-10">
            <div className="absolute inset-0 border-8 border-emerald-100 rounded-full animate-pulse"></div>
            <div className="absolute inset-4 border-8 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
            <div className="absolute inset-[35%] bg-emerald-600 rounded-full animate-pulse"></div>
          </div>

          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6 text-center">
            Generating AI Review...
          </h2>

          <p className="text-xl text-gray-600 max-w-xl text-center leading-relaxed animate-pulse">
            {message}
          </p>

          <p className="mt-10 text-sm text-gray-500 italic">
            This usually takes 10–30 seconds. Please stay on this page.
          </p>
        </>
      )}

      {status === 'completed' && (
        <div className="text-center">
          <div className="text-6xl mb-6">🎉</div>
          <h2 className="text-3xl font-bold text-emerald-700 mb-4">
            Review Ready!
          </h2>
          <p className="text-xl text-gray-600">Redirecting to dashboard...</p>
        </div>
      )}

      {status === 'error' && (
        <div className="text-center">
          <div className="text-6xl mb-6">😕</div>
          <h2 className="text-3xl font-bold text-red-600 mb-4">
            Oops!
          </h2>
          <p className="text-xl text-gray-600">{message}</p>
          <button
            onClick={() => navigate('/dashboard')}
            className="mt-6 px-8 py-3 bg-emerald-600 text-white rounded-xl hover:bg-emerald-700"
          >
            Back to Dashboard
          </button>
        </div>
      )}
    </div>
  );
}