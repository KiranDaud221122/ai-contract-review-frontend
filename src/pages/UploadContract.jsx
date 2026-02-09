// src/pages/UploadContract.jsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { uploadContract } from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function UploadContract() {
  const { userId } = useAuth();
  const [file, setFile] = useState(null);
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleUpload = async () => {
    if (!file) {
      setStatus('Please select a file first');
      return;
    }

    if (!userId) {
      setStatus('Please login first');
      return;
    }

    setLoading(true);
    setStatus('');

    try {
  const res = await uploadContract(file);
  const contractId = res.data;

  setStatus(`Upload successful! Contract ID: ${contractId}`);
  
  // Go to loading page
  setTimeout(() => {
    navigate(`/review-loading/${contractId}`);
  }, 1500);
    } catch (err) {
      let msg = 'Upload failed';
      if (err.response) {
        msg += ` (${err.response.status}) - ${err.response.data?.message || 'Server error'}`;
      } else {
        msg += ' - ' + err.message;
      }
      setStatus(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto py-12 px-4">
      <h1 className="text-4xl font-bold text-center mb-10 text-gray-800">
        Upload Your Contract
      </h1>

      <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
        <input
          type="file"
          accept=".pdf,.doc,.docx"
          onChange={(e) => setFile(e.target.files?.[0] || null)}
          className="block w-full mb-6 text-sm text-gray-500 file:mr-6 file:py-3 file:px-8 file:rounded-xl file:border-0 file:text-base file:font-medium file:bg-emerald-50 file:text-emerald-700 hover:file:bg-emerald-100 cursor-pointer"
        />

        {file && (
          <div className="mb-8 p-4 bg-gray-50 rounded-xl">
            <p className="text-gray-800 font-medium">
              Selected: <span className="font-bold">{file.name}</span>
            </p>
            <p className="text-sm text-gray-600 mt-1">
              Size: {(file.size / 1024 / 1024).toFixed(2)} MB
            </p>
          </div>
        )}

        <button
          onClick={handleUpload}
          disabled={loading || !file}
          className="w-full py-4 px-6 bg-emerald-600 text-white font-bold text-lg rounded-xl hover:bg-emerald-700 disabled:opacity-60 transition-all"
        >
          {loading ? 'Uploading...' : 'Upload Contract'}
        </button>

        {status && (
          <div className={`mt-6 p-4 rounded-xl text-center font-medium text-lg border ${
            status.includes('success') ? 'bg-green-50 border-green-200 text-green-800' : 'bg-red-50 border-red-200 text-red-800'
          }`}>
            {status}
          </div>
        )}
      </div>
    </div>
  );
}