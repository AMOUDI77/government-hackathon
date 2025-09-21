import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Car, FileText, CreditCard } from 'lucide-react';
import Header from '../Header.jsx';
import Footer from '../Footer.jsx';
import ServiceGrid from '../services/ServiceGrid.jsx';

const ServicesPage = () => {
  const navigate = useNavigate();

  // Check authentication
  useEffect(() => {
    const auth = JSON.parse(localStorage.getItem('auth') || '{}');
    if (!auth.sessionId) {
      navigate('/login');
    }
  }, [navigate]);

  const services = [
    {
      key: 'transfer',
      title: 'Vehicle Ownership Transfer',
      description: 'AI-assisted document processing to transfer ownership quickly and securely.',
      icon: Car,
      cta: 'Start Transfer',
      onClick: () => navigate('/vehicle-transfer')
    },
    {
      key: 'license',
      title: 'License Renewal',
      description: 'Renew your driving license with automated verification and digital delivery.',
      icon: FileText,
      cta: 'Renew License',
      onClick: () => navigate('/license-renewal')
    },
    {
      key: 'fines',
      title: 'Traffic Fines',
      description: 'Query and pay summons instantly with secure payment gateways.',
      icon: CreditCard,
      cta: 'View & Pay Fines',
      onClick: () => navigate('/fines')
    }
  ];

  return (
    <div className="page-container">
      <Header />
      <main className="page-main">
        <div className="page-content">
          <h1 className="page-title">Services</h1>
          <p className="page-subtitle">Choose from our available government services</p>
          <ServiceGrid services={services} />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default ServicesPage;

