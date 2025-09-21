import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Car, FileText, Clock, ArrowRight } from 'lucide-react';
import Header from '../Header.jsx';
import Footer from '../Footer.jsx';

function LandingPage() {
  const navigate = useNavigate();
  const [icNumber, setIcNumber] = useState('');

  const handleGetStarted = () => {
    navigate('/login');
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleGetStarted();
    }
  };

  return (
    <div className="landing-page">
      <Header />
      
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-background">
          <div className="floating-elements">
            <div className="floating-element element-1"></div>
            <div className="floating-element element-2"></div>
            <div className="floating-element element-3"></div>
            <div className="floating-element element-4"></div>
            <div className="floating-element element-5"></div>
            <div className="floating-element element-6"></div>
          </div>
          <div className="gradient-orbs">
            <div className="orb orb-1"></div>
            <div className="orb orb-2"></div>
            <div className="orb orb-3"></div>
          </div>
        </div>
        
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">
              <span className="title-line-1">Digital Vehicle</span>
              <span className="title-line-2">Services Hub</span>
            </h1>
            
            <p className="hero-description">
              Transform your JPJ experience with AI-powered digital services. 
              Complete vehicle transfers, license renewals, and fine payments securely online.
            </p>
            
            {/* IC Number Input */}
            <div className="hero-input-section">
              <div className="input-container">
                <input
                  type="text"
                  value={icNumber}
                  onChange={(e) => setIcNumber(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Enter IC Number (850123-14-5678)"
                  className="ic-input"
                />
                <button 
                  onClick={handleGetStarted}
                  className="access-button"
                >
                  Access
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
        
        {/* Floating Cards */}
        <div className="floating-cards">
          {/* Left Card - Smart Transfer */}
          <div className="floating-card left-card">
            <div className="card-content">
              <div className="card-icon">
                <Car className="w-6 h-6" />
              </div>
              <div className="card-text">
                <h3 className="card-title">Smart Transfer</h3>
                <p className="card-subtitle">AI Verified</p>
              </div>
              <div className="progress-section">
                <div className="progress-bar">
                  <div className="progress-fill"></div>
                </div>
                <span className="progress-text">100%</span>
              </div>
              <div className="readiness-label">Readiness</div>
            </div>
          </div>
          
          {/* Right Card - Digital Licenses */}
          <div className="floating-card right-card">
            <div className="card-content">
              <div className="card-icon">
                <FileText className="w-6 h-6" />
              </div>
              <div className="card-text">
                <h3 className="card-title">Digital Licenses</h3>
                <p className="card-subtitle">Modern & Secure</p>
              </div>
              <div className="availability-section">
                <div className="availability-badge">
                  <Clock className="w-4 h-4" />
                  <span className="availability-time">24/7</span>
                  <span className="availability-text">Always Available</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Trust Indicators Section */}
      <section className="trust-section">
        <div className="container">
          <div className="trust-grid">
            <div className="trust-item animate__animated animate__fadeInUp">
              <div className="trust-icon">
                <i className="fas fa-check-circle"></i>
              </div>
              <h3 className="trust-title">99.8% Accuracy</h3>
              <p className="trust-description">AI-powered document processing</p>
            </div>
            
            <div className="trust-item animate__animated animate__fadeInUp" style={{animationDelay: '0.2s'}}>
              <div className="trust-icon">
                <i className="fas fa-bolt"></i>
              </div>
              <h3 className="trust-title">3-Minute Processing</h3>
              <p className="trust-description">Complete transactions instantly</p>
            </div>
            
            <div className="trust-item animate__animated animate__fadeInUp" style={{animationDelay: '0.4s'}}>
              <div className="trust-icon">
                <i className="fas fa-shield-alt"></i>
              </div>
              <h3 className="trust-title">Bank-Level Security</h3>
              <p className="trust-description">Government-grade encryption</p>
            </div>
          </div>
        </div>
      </section>
      
      {/* Features Section */}
      <section className="section bg-gray-50">
        <div className="container">
          <h2 className="text-3xl text-primary text-center mb-12">
            Why Choose SmartTransport?
          </h2>
          
          <div className="grid grid-3">
            <div className="card">
              <div className="feature-icon mb-8">🔒</div>
              <h3 className="text-xl text-primary mb-4">100% Secure</h3>
              <p className="text-secondary mb-4">
                Government-grade encryption and security protocols protect your personal data.
              </p>
              <div className="text-sm text-secondary">256-bit SSL/ISO 27001</div>
            </div>
            
            <div className="card">
              <div className="feature-icon mb-8">⚡</div>
              <h3 className="text-xl text-primary mb-4">Lightning Fast</h3>
              <p className="text-secondary mb-4">
                Process applications in minutes instead of days with our AI-powered system.
              </p>
              <div className="text-sm text-secondary">5 min avg • 99.9% uptime</div>
            </div>
            
            <div className="card">
              <div className="feature-icon mb-8">🤖</div>
              <h3 className="text-xl text-primary mb-4">AI Powered</h3>
              <p className="text-secondary mb-4">
                Smart document verification and automated processing for maximum accuracy.
              </p>
              <div className="text-sm text-secondary">99.8% accuracy • 24/7 processing</div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Services Section */}
      <section className="section bg-white">
        <div className="container">
          <h2 className="services-title">
            Government Services
          </h2>
          <div className="services-grid">
            <div className="service-card animate__animated animate__fadeInUp">
              <div className="service-icon">
                <i className="fas fa-car"></i>
              </div>
              <h3 className="service-title">Vehicle Ownership Transfer</h3>
              <p className="service-description">
                Complete vehicle transfers in minutes using AI document processing. Upload your documents and let our smart system handle the rest.
              </p>
              <div className="service-details">
                <div className="detail-item">
                  <span className="detail-label">Processing Time</span>
                  <span className="detail-value">3 minutes</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">AI Accuracy</span>
                  <span className="detail-value">99.8%</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Success Rate</span>
                  <span className="detail-value">100%</span>
                </div>
              </div>
              <button className="service-button">
                <i className="fas fa-arrow-right"></i>
                Start Transfer
              </button>
            </div>
            
            <div className="service-card animate__animated animate__fadeInUp" style={{animationDelay: '0.2s'}}>
              <div className="service-icon">
                <i className="fas fa-id-card"></i>
              </div>
              <h3 className="service-title">License Renewal</h3>
              <p className="service-description">
                Renew your driving license quickly with smart document recognition. No more long queues or paperwork hassles.
              </p>
              <div className="service-details">
                <div className="detail-item">
                  <span className="detail-label">Standard Fee</span>
                  <span className="detail-value">RM 150</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Validity Period</span>
                  <span className="detail-value">5 years</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Digital Copy</span>
                  <span className="detail-value">Included</span>
                </div>
              </div>
              <button className="service-button">
                <i className="fas fa-sync-alt"></i>
                Renew License
              </button>
            </div>
            
            <div className="service-card animate__animated animate__fadeInUp" style={{animationDelay: '0.4s'}}>
              <div className="service-icon">
                <i className="fas fa-credit-card"></i>
              </div>
              <h3 className="service-title">Traffic Fines</h3>
              <p className="service-description">
                Check and pay your traffic fines instantly. Get real-time updates and avoid late payment penalties.
              </p>
              <div className="service-details">
                <div className="detail-item">
                  <span className="detail-label">Payment Methods</span>
                  <span className="detail-value">Multiple</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Instant Receipt</span>
                  <span className="detail-value">Digital</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Notifications</span>
                  <span className="detail-value">Real-time</span>
                </div>
              </div>
              <button className="service-button">
                <i className="fas fa-credit-card"></i>
                Check Fines
              </button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default LandingPage;
