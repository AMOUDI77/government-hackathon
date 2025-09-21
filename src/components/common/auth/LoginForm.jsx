import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';

const LoginForm = ({ onSubmit, prefill = {} }) => {
  const [ic, setIc] = useState(prefill.ic || '');
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Call the onSubmit function passed from parent
      onSubmit({ ic, phone });
    } catch (error) {
      console.error('Login failed:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="form-group">
        <label className="form-label">
          IC Number
        </label>
        <input
          type="text"
          value={ic}
          onChange={(e) => setIc(e.target.value)}
          placeholder="850123-14-5678"
          className="form-input"
          required
        />
      </div>

      <div className="form-group">
        <label className="form-label">
          Phone Number
        </label>
        <input
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="+60 12-345 6789"
          className="form-input"
          required
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="btn-primary w-full py-4 text-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading ? (
          <div className="flex items-center justify-center space-x-3">
            <div className="loading-spinner"></div>
            <span>Sending OTP...</span>
          </div>
        ) : (
          <div className="flex items-center justify-center space-x-3">
            <span>Send Verification Code</span>
            <ArrowRight size={20} />
          </div>
        )}
      </button>
    </form>
  );
};

export default LoginForm;