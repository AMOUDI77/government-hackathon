import React, { useMemo } from 'react';
import Header from '../Header.jsx';
import Footer from '../Footer.jsx';
import LoginForm from '../auth/LoginForm.jsx';
import { useNavigate, useLocation } from 'react-router-dom';

const LoginPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const icPrefill = useMemo(() => {
    const params = new URLSearchParams(location.search);
    return params.get('ic') || '';
  }, [location.search]);

  const handleSubmit = async ({ ic, phone }) => {
    // Navigate to OTP page with form data
    navigate('/otp', { 
      state: { 
        formData: { ic, phone } 
      } 
    });
  };

  return (
    <div className="page-container">
      <Header />
      <main className="page-main">
        <div className="page-content">
          <div className="max-w-md mx-auto">
            <div className="page-card">
              {/* Header */}
              <div className="text-center mb-8">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                </div>
                <h1 className="text-2xl font-bold text-gray-900 mb-2">Welcome Back</h1>
                <p className="text-gray-600">
                  Enter your details to access government services
                </p>
              </div>

              {/* Form */}
              <LoginForm onSubmit={handleSubmit} prefill={{ ic: icPrefill }} />

              {/* Footer */}
              <div className="mt-8 text-center">
                <p className="text-sm text-gray-500">
                  Secure government portal • Protected by encryption
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default LoginPage;

