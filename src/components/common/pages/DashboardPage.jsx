import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Car, FileText, CreditCard, TrendingUp, ArrowRight, Bell, Settings } from 'lucide-react';
import Header from '../Header.jsx';
import Footer from '../Footer.jsx';

const DashboardPage = () => {
  const navigate = useNavigate();
  // Check authentication
  useEffect(() => {
    const auth = JSON.parse(localStorage.getItem('auth') || '{}');
    if (!auth.sessionId) {
      navigate('/login');
    }
  }, [navigate]);

  const recentTransactions = [
    { id: 'TXN-001', service: 'License Renewal', date: '2025-01-15', status: 'completed', amount: 150 },
    { id: 'TXN-002', service: 'Fine Payment', date: '2025-01-12', status: 'completed', amount: 80 },
    { id: 'TXN-003', service: 'Vehicle Transfer', date: '2025-01-10', status: 'processing', amount: 200 }
  ];

  const notifications = [
    { id: 1, type: 'success', message: 'License renewed successfully', time: '2 hours ago' },
    { id: 2, type: 'info', message: 'New AI features available', time: '1 day ago' },
    { id: 3, type: 'warning', message: 'License expires in 30 days', time: '3 days ago' }
  ];

  return (
    <div className="dashboard-container">
      <Header />
      <main className="dashboard-main">
        {/* Hero Section - Clean */}
        <div className="dashboard-hero-clean">
          <div className="hero-content-clean">
            <h1 className="hero-title-clean">
              Welcome to Your Smart Dashboard
            </h1>
            
            <p className="hero-subtitle-clean">
              Experience the future of government services with AI-powered solutions
            </p>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="dashboard-content">
          <div className="section-header">
            <h2 className="section-title">Quick Actions</h2>
          </div>
          
          <div className="quick-actions-grid">
            <div className="action-card primary" onClick={() => navigate('/license-renewal')}>
              <div className="action-icon">
                <FileText className="w-8 h-8" />
              </div>
              <div className="action-content">
                <h3 className="action-title">License Renewal</h3>
                <p className="action-description">AI-powered document verification</p>
              </div>
              <ArrowRight className="w-5 h-5 action-arrow" />
            </div>

            <div className="action-card primary" onClick={() => navigate('/fines')}>
              <div className="action-icon">
                <CreditCard className="w-8 h-8" />
              </div>
              <div className="action-content">
                <h3 className="action-title">Pay Fines</h3>
                <p className="action-description">Instant payment processing</p>
              </div>
              <ArrowRight className="w-5 h-5 action-arrow" />
            </div>

            <div className="action-card primary" onClick={() => navigate('/vehicle-transfer')}>
              <div className="action-icon">
                <Car className="w-8 h-8" />
              </div>
              <div className="action-content">
                <h3 className="action-title">Vehicle Transfer</h3>
                <p className="action-description">Smart ownership transfer</p>
              </div>
              <ArrowRight className="w-5 h-5 action-arrow" />
            </div>
          </div>

          {/* Activity & Notifications */}
          <div className="dashboard-grid">
            {/* Recent Transactions */}
            <div className="activity-card">
              <div className="card-header">
                <div className="card-title">
                  <TrendingUp className="w-5 h-5" />
                  <h3>Recent Activity</h3>
                </div>
                <button className="view-all-btn">
                  View All
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
              <div className="activity-list">
                {recentTransactions.map((txn) => (
                  <div key={txn.id} className="activity-item">
                    <div className="activity-icon">
                      <div className={`status-dot ${
                        txn.status === 'completed' ? 'completed' : 'processing'
                      }`}></div>
                    </div>
                    <div className="activity-content">
                      <div className="activity-main">
                        <span className="activity-service">{txn.service}</span>
                        <span className="activity-amount">RM {txn.amount}</span>
                      </div>
                      <div className="activity-meta">
                        <span className="activity-id">{txn.id}</span>
                        <span className="activity-date">{txn.date}</span>
                        <span className={`activity-status ${txn.status}`}>
                          {txn.status}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Notifications */}
            <div className="notifications-card">
              <div className="card-header">
                <div className="card-title">
                  <Bell className="w-5 h-5" />
                  <h3>Notifications</h3>
                </div>
                <button className="settings-btn">
                  <Settings className="w-4 h-4" />
                </button>
              </div>
              <div className="notifications-list">
                {notifications.map((notif) => (
                  <div key={notif.id} className={`notification-item ${notif.type}`}>
                    <div className="notification-icon">
                      <div className={`notification-dot ${notif.type}`}></div>
                    </div>
                    <div className="notification-content">
                      <p className="notification-message">{notif.message}</p>
                      <span className="notification-time">{notif.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default DashboardPage;
