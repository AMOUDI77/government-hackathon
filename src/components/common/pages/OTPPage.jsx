import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Header from '../Header.jsx';
import Footer from '../Footer.jsx';

const OTPPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({ ic: '', phone: '' });

  // Get form data from location state
  useEffect(() => {
    if (location.state?.formData) {
      setFormData(location.state.formData);
    } else {
      // If no form data, redirect to login
      navigate('/login');
    }
  }, [location.state, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Simulate verification delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mock verify success if 6 digits
      if (otp?.length === 6) {
        // Create session
        const sessionId = `sess_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
        localStorage.setItem('auth', JSON.stringify({ 
          ic: formData.ic, 
          phone: formData.phone, 
          sessionId,
          ts: Date.now() 
        }));
        
        // Navigate to dashboard
        navigate('/dashboard');
      }
    } catch (error) {
      console.error('Verification failed:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleOtpChange = (index, value) => {
    const newOtp = otp.split('');
    newOtp[index] = value.replace(/\D/g, '');
    setOtp(newOtp.join(''));
    
    // Auto-focus next input
    if (value && index < 5) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      if (nextInput) nextInput.focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      const prevInput = document.getElementById(`otp-${index - 1}`);
      if (prevInput) prevInput.focus();
    }
  };

  return (
    <div className="page-container">
      <Header />
      <main className="page-main otp-page">
        <div className="page-content">
          <div className="max-w-sm mx-auto">
            <div className="page-card">
              {/* Header */}
              <div className="text-center mb-8">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                </div>
                <h1 className="text-2xl font-bold text-gray-900 mb-2">Verify Your Code</h1>
                <p className="text-gray-600">
                  We sent a verification code to your phone
                </p>
              </div>

          {/* OTP Form */}
          <form onSubmit={handleSubmit}>
            <div className="code-inputs">
              {[0, 1, 2, 3, 4, 5].map((index) => (
                <input
                  key={index}
                  id={`otp-${index}`}
                  type="text"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  maxLength={1}
                  value={otp[index] || ''}
                  onChange={(e) => handleOtpChange(index, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(e, index)}
                  className="code-input"
                  required
                />
              ))}
            </div>
            
            <div className="text-center mb-4">
              <p className="text-xs text-gray-500">
                Demo: Use any 6-digit code (e.g., 123456)
              </p>
            </div>
            
            <button
              type="submit"
              disabled={loading || otp.length !== 6}
              className="verify-button"
            >
              {loading ? (
                <span>Verifying...</span>
              ) : (
                <span>Verify</span>
              )}
            </button>
          </form>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default OTPPage;
