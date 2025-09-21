import React, { useState } from 'react';

const OTPVerification = ({ onVerify, phone }) => {
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await onVerify?.(otp);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-4">
        <div className="text-center">
          <label className="block text-sm font-semibold text-gray-700 mb-4">Enter Verification Code</label>
          <div className="flex justify-center space-x-3">
            {[0, 1, 2, 3, 4, 5].map((index) => (
              <input
                key={index}
                type="text"
                inputMode="numeric"
                pattern="[0-9]*"
                maxLength={1}
                value={otp[index] || ''}
                onChange={(e) => {
                  const newOtp = otp.split('');
                  newOtp[index] = e.target.value.replace(/\D/g, '');
                  setOtp(newOtp.join(''));
                  
                  // Auto-focus next input
                  if (e.target.value && index < 5) {
                    const nextInput = e.target.parentNode.children[index + 1];
                    if (nextInput) nextInput.focus();
                  }
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Backspace' && !otp[index] && index > 0) {
                    const prevInput = e.target.parentNode.children[index - 1];
                    if (prevInput) prevInput.focus();
                  }
                }}
                className="w-12 h-12 border-2 border-gray-200 rounded-xl text-center text-xl font-bold focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                required
              />
            ))}
          </div>
        </div>
        
        {phone ? (
          <div className="text-center p-4 bg-blue-50 rounded-xl border border-blue-200">
            <p className="text-sm text-blue-700">
              <span className="font-semibold">Code sent to:</span> {phone}
            </p>
            <p className="text-xs text-blue-600 mt-1">Check your SMS messages</p>
            <p className="text-xs text-gray-500 mt-2">
              <strong>Demo:</strong> Use any 6-digit code (e.g., 123456)
            </p>
          </div>
        ) : null}
      </div>
      
      <button
        type="submit"
        disabled={loading || otp.length !== 6}
        className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 disabled:opacity-60 disabled:cursor-not-allowed text-white font-bold py-4 rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
      >
        {loading ? (
          <div className="flex items-center justify-center space-x-2">
            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            <span>Verifying...</span>
          </div>
        ) : (
          <div className="flex items-center justify-center space-x-2">
            <span>Verify & Continue</span>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
        )}
      </button>
      
      <div className="text-center">
        <button
          type="button"
          className="text-sm text-blue-600 hover:text-blue-700 font-medium"
          onClick={() => {
            // Resend OTP logic here
            console.log('Resend OTP');
          }}
        >
          Didn't receive code? Resend
        </button>
      </div>
    </form>
  );
};

export default OTPVerification;
