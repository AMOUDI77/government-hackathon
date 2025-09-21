import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import LandingPage from './components/common/pages/LandingPage.jsx';
import LoginPage from './components/common/pages/LoginPage.jsx';
import OTPPage from './components/common/pages/OTPPage.jsx';
import ServicesPage from './components/common/pages/ServicesPage.jsx';
import FinesPage from './components/common/pages/FinesPage.jsx';
import LicenseRenewalPage from './components/common/pages/LicenseRenewalPage.jsx';
import DashboardPage from './components/common/pages/DashboardPage.jsx';
import VehicleTransferPage from './components/common/pages/VehicleTransferPage.jsx';
import ChatPage from './components/common/pages/ChatPage.jsx'; // أنشئه إذا غير موجود

import './styles/variables.css';
import './styles/components.css';

function App() {
  return (
    
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/otp" element={<OTPPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/vehicle-transfer" element={<VehicleTransferPage />} />
          <Route path="/chat/:service" element={<ChatPage />} />
          <Route path="/fines" element={<FinesPage />} />
          <Route path="/license-renewal" element={<LicenseRenewalPage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
