'use client';

import { useState, useEffect } from 'react';

interface ApiResponse {
  // Define the structure based on the actual API response
  [key: string]: any;
}

export default function TestPage() {
  const [data, setData] = useState<ApiResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const callApi = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch('https://hubeye-ku-bk-pre-prod.delhivery.com/connection/alerts/metrics?start_time=2025-07-28T07:00:00&end_time=2025-07-28T13:00:00', {
        method: 'GET',
        headers: {
          'accept': 'application/json, text/plain, /',
          'accept-language': 'en-GB,en-US;q=0.9,en;q=0.8',
          'authorization': 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VybmFtZSI6ImpveWRlZXAuYmFuZXJqZWUxIiwicGhvbmVfbnVtYmVyIjoiKzkxODUyNzUyMjg0MyIsImxhc3RfbmFtZSI6IkJhbmVyamVlIiwicGluIjpmYWxzZSwicmVhZF9hbGxfY2VudGVycyI6dHJ1ZSwidXNlcl90eXBlIjoiT1IiLCJpYXQiOjE3NTM2Nzk2MTIsInRlbmFudCI6IkRlbGhpdmVyeSIsImF1ZCI6Ii5kZWxoaXZlcnkuY29tIiwiZmlyc3RfbmFtZSI6IkpveWRlZXAiLCJzdWIiOiJ1bXM6OnVzZXI6OjYyOWFlYTI2LTFlNWYtMTFlYi05Y2UyLTAyOGNmNmZkYTMyOCIsIndyaXRlX2FsbF9jZW50ZXJzIjp0cnVlLCJpZGxlIjoxNzU0Mjg0NDEyLCJleHAiOjE3NTM3NjYwMTIsImRhcndpbl9maWQiOiJJTkhSQUFJWCIsInRva2VuX2lkIjoiZTg5ZmU0ZTMtOTZiZS00ODNmLThmMjEtNmJhZDQwODhiODBmIiwiZW1haWwiOiJqb3lkZWVwLmJhbmVyamVlQGRlbGhpdmVyeS5jb20iLCJhcGlfdmVyc2lvbiI6InYxIiwidG9lIjoxNzUzNjc5NjEyfQ.B7fhqzfIysiUqT9WED-GerFkWx0P66QvoMWqdmNtE2s',
          'content-type': 'application/json'
        }
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();
      setData(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const callApiWithMinimalHeaders = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch('https://hubeye-ku-bk-pre-prod.delhivery.com/connection/alerts/metrics?start_time=2025-07-28T07:00:00&end_time=2025-07-28T13:00:00', {
        method: 'GET',
        headers: {
          'authorization': 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VybmFtZSI6ImpveWRlZXAuYmFuZXJqZWUxIiwicGhvbmVfbnVtYmVyIjoiKzkxODUyNzUyMjg0MyIsImxhc3RfbmFtZSI6IkJhbmVyamVlIiwicGluIjpmYWxzZSwicmVhZF9hbGxfY2VudGVycyI6dHJ1ZSwidXNlcl90eXBlIjoiT1IiLCJpYXQiOjE3NTM2Nzk2MTIsInRlbmFudCI6IkRlbGhpdmVyeSIsImF1ZCI6Ii5kZWxoaXZlcnkuY29tIiwiZmlyc3RfbmFtZSI6IkpveWRlZXAiLCJzdWIiOiJ1bXM6OnVzZXI6OjYyOWFlYTI2LTFlNWYtMTFlYi05Y2UyLTAyOGNmNmZkYTMyOCIsIndyaXRlX2FsbF9jZW50ZXJzIjp0cnVlLCJpZGxlIjoxNzU0Mjg0NDEyLCJleHAiOjE3NTM3NjYwMTIsImRhcndpbl9maWQiOiJJTkhSQUFJWCIsInRva2VuX2lkIjoiZTg5ZmU0ZTMtOTZiZS00ODNmLThmMjEtNmJhZDQwODhiODBmIiwiZW1haWwiOiJqb3lkZWVwLmJhbmVyamVlQGRlbGhpdmVyeS5jb20iLCJhcGlfdmVyc2lvbiI6InYxIiwidG9lIjoxNzUzNjc5NjEyfQ.B7fhqzfIysiUqT9WED-GerFkWx0P66QvoMWqdmNtE2s'
        }
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();
      setData(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // Call API on component mount
    callApi();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-lg shadow-lg p-6">
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">API Test Page</h1>
            <p className="text-gray-600">
              Testing connection to Delhivery HubEye API
            </p>
          </div>

          <div className="mb-6">
            <div className="flex flex-wrap gap-4">
              <button
                onClick={callApi}
                disabled={loading}
                className="bg-indigo-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-indigo-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
              >
                {loading ? 'Calling API...' : 'Call API (Full Headers)'}
              </button>
              <button
                onClick={callApiWithMinimalHeaders}
                disabled={loading}
                className="bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
              >
                {loading ? 'Calling API...' : 'Call API (Minimal Headers)'}
              </button>
            </div>
            <p className="text-sm text-gray-600 mt-2">
              Try the minimal headers option if you encounter CORS issues with the full headers.
            </p>
          </div>

          {loading && (
            <div className="flex items-center justify-center py-8">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
              <span className="ml-3 text-lg text-gray-600">Loading...</span>
            </div>
          )}

          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
              <div className="flex">
                <div className="flex-shrink-0">
                  <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                  </svg>
                </div>
                <div className="ml-3">
                  <h3 className="text-sm font-medium text-red-800">Error</h3>
                  <div className="mt-2 text-sm text-red-700">
                    <p>{error}</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {data && (
            <div className="space-y-6">
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <div className="flex">
                  <div className="flex-shrink-0">
                    <svg className="h-5 w-5 text-green-400" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div className="ml-3">
                    <h3 className="text-sm font-medium text-green-800">Success</h3>
                    <div className="mt-2 text-sm text-green-700">
                      <p>API call completed successfully!</p>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="text-xl font-semibold text-gray-900 mb-4">API Response</h2>
                <div className="bg-gray-900 rounded-lg p-4 overflow-auto">
                  <pre className="text-green-400 text-sm whitespace-pre-wrap">
                    {JSON.stringify(data, null, 2)}
                  </pre>
                </div>
              </div>

              <div>
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Response Details</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div className="bg-gray-50 rounded-lg p-4">
                    <h3 className="font-medium text-gray-900 mb-2">Response Type</h3>
                    <p className="text-gray-600">{typeof data}</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <h3 className="font-medium text-gray-900 mb-2">Keys Count</h3>
                    <p className="text-gray-600">{Object.keys(data).length}</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <h3 className="font-medium text-gray-900 mb-2">Response Size</h3>
                    <p className="text-gray-600">{JSON.stringify(data).length} characters</p>
                  </div>
                </div>
              </div>

              {data && typeof data === 'object' && (
                <div>
                  <h2 className="text-xl font-semibold text-gray-900 mb-4">Response Structure</h2>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <ul className="space-y-2">
                      {Object.keys(data).map((key) => (
                        <li key={key} className="flex items-center">
                          <span className="font-medium text-gray-900 mr-2">{key}:</span>
                          <span className="text-gray-600">
                            {typeof data[key] === 'object' 
                              ? `${Array.isArray(data[key]) ? 'Array' : 'Object'} (${Object.keys(data[key] || {}).length} items)`
                              : typeof data[key]
                            }
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
} 