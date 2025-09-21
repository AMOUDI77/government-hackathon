import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { CreditCard, AlertCircle, CheckCircle, Clock } from 'lucide-react';
import Header from '../Header.jsx';
import Footer from '../Footer.jsx';
import { getFines, payFines } from '../service/api.js';

const FinesPage = () => {
  const navigate = useNavigate();
  const [fines, setFines] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedFine, setSelectedFine] = useState(null);
  const [paymentLoading, setPaymentLoading] = useState(false);

  // Check authentication
  useEffect(() => {
    const auth = JSON.parse(localStorage.getItem('auth') || '{}');
    if (!auth.sessionId) {
      navigate('/login');
    }
  }, [navigate]);

  // Load fines from API
  useEffect(() => {
    const loadFines = async () => {
      try {
        const auth = JSON.parse(localStorage.getItem('auth') || '{}');
        if (!auth.sessionId) {
          navigate('/login');
          return;
        }

        const result = await getFines(auth.sessionId);
        if (result.success) {
          setFines(result.fines || []);
        } else {
          console.error('Failed to load fines:', result.error);
          // Fallback to empty array
          setFines([]);
        }
      } catch (error) {
        console.error('Error loading fines:', error);
        setFines([]);
      } finally {
        setLoading(false);
      }
    };

    loadFines();
  }, [navigate]);

  const handlePayFine = async (fine) => {
    setSelectedFine(fine);
    setPaymentLoading(true);

    try {
      const auth = JSON.parse(localStorage.getItem('auth') || '{}');
      const result = await payFines(auth.sessionId, [fine.id], 'credit_card');
      
      if (result.success) {
        // Update fine status
        setFines(prevFines => 
          prevFines.map(f => 
            f.id === fine.id ? { ...f, status: 'paid' } : f
          )
        );
        alert(`Payment successful! Payment ID: ${result.paymentId}`);
      } else {
        alert(`Payment failed: ${result.error}`);
      }
      
      setSelectedFine(null);
    } catch (error) {
      console.error('Payment failed:', error);
      alert('Payment failed. Please try again.');
    } finally {
      setPaymentLoading(false);
    }
  };

  const totalUnpaid = fines
    .filter(fine => fine.status === 'unpaid')
    .reduce((sum, fine) => sum + fine.amount, 0);

  const totalPaid = fines
    .filter(fine => fine.status === 'paid')
    .reduce((sum, fine) => sum + fine.amount, 0);

  if (loading) {
    return (
      <div className="page-container">
        <Header />
        <main className="page-main">
          <div className="page-content">
            <div className="flex items-center justify-center min-h-64">
              <div className="loading-spinner"></div>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="page-container">
      <Header />
      <main className="page-main">
        <div className="page-content">
          <div className="mb-8">
            <h1 className="page-title">Traffic Fines</h1>
            <p className="page-subtitle">View and pay your traffic violations</p>
          </div>

          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="page-card">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-red-100 text-red-600 flex items-center justify-center">
                  <AlertCircle className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">Unpaid Fines</h3>
                  <p className="text-2xl font-bold text-red-600">RM {totalUnpaid}</p>
                </div>
              </div>
            </div>

            <div className="page-card">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-green-100 text-green-600 flex items-center justify-center">
                  <CheckCircle className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">Paid Fines</h3>
                  <p className="text-2xl font-bold text-green-600">RM {totalPaid}</p>
                </div>
              </div>
            </div>

            <div className="page-card">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">Total Fines</h3>
                  <p className="text-2xl font-bold text-blue-600">{fines.length}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Fines List */}
          <div className="space-y-4">
            {fines.map((fine) => (
              <div key={fine.id} className="page-card">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-lg font-semibold text-gray-900">
                        Fine #{fine.id}
                      </h3>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        fine.status === 'paid' 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-red-100 text-red-800'
                      }`}>
                        {fine.status === 'paid' ? 'Paid' : 'Unpaid'}
                      </span>
                    </div>
                    
                    <p className="text-gray-700 mb-2">{fine.violation}</p>
                    <p className="text-sm text-gray-500 mb-1">
                      <strong>Location:</strong> {fine.location}
                    </p>
                    <p className="text-sm text-gray-500 mb-1">
                      <strong>Date:</strong> {fine.date}
                    </p>
                    <p className="text-sm text-gray-500 mb-3">
                      <strong>Due Date:</strong> {fine.dueDate}
                    </p>
                    
                    <div className="flex items-center gap-4">
                      <span className="text-xl font-bold text-gray-900">
                        RM {fine.amount}
                      </span>
                    </div>
                  </div>
                  
                  <div className="ml-4">
                    {fine.status === 'unpaid' ? (
                      <button
                        onClick={() => handlePayFine(fine)}
                        disabled={paymentLoading && selectedFine?.id === fine.id}
                        className="btn-primary px-6 py-2 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {paymentLoading && selectedFine?.id === fine.id ? (
                          <div className="flex items-center gap-2">
                            <div className="loading-spinner w-4 h-4"></div>
                            <span>Processing...</span>
                          </div>
                        ) : (
                          <div className="flex items-center gap-2">
                            <CreditCard className="w-4 h-4" />
                            <span>Pay Now</span>
                          </div>
                        )}
                      </button>
                    ) : (
                      <div className="flex items-center gap-2 text-green-600">
                        <CheckCircle className="w-5 h-5" />
                        <span className="font-medium">Paid</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {fines.length === 0 && (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">No Fines Found</h3>
              <p className="text-gray-600">You have no outstanding traffic fines.</p>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default FinesPage;