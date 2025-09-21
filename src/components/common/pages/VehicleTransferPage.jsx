import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Car, 
  User, 
  FileText, 
  Shield, 
  CheckCircle, 
  CreditCard,
  Smartphone,
  Wallet,
  Upload,
  ArrowLeft,
  MapPin,
  Phone,
  IdCard,
  Home,
  RefreshCw,
  Bot
} from 'lucide-react';
import Header from '../Header.jsx';
import Footer from '../Footer.jsx';
import { mockProcessVehicleTransfer } from '../service/api.js';

const VehicleTransferPage = () => {
  const navigate = useNavigate();

  // Check authentication
  useEffect(() => {
    const auth = JSON.parse(localStorage.getItem('auth') || '{}');
    if (!auth.sessionId) {
      navigate('/login');
    }
  }, [navigate]);
  const [step, setStep] = useState('documents'); // documents, verification, buyer-info, review, payment
  const [documents, setDocuments] = useState([]);
  const [vehicleInfo, setVehicleInfo] = useState({
    plateNumber: 'ABC1234',
    engineNumber: 'ENG789456',
    chassisNumber: 'CHS123456789',
    currentOwner: 'Ahmad bin Ali',
    transferFee: 50
  });
  const [buyerInfo, setBuyerInfo] = useState({
    name: '',
    ic: '',
    phone: '',
    address: ''
  });
  const [loading, setLoading] = useState(false);
  const [verificationResult, setVerificationResult] = useState(null);
  const [showSuccess, setShowSuccess] = useState(false);
  const [transferDetails, setTransferDetails] = useState(null);

  const handleFileUpload = (e) => {
    const files = Array.from(e.target.files);
    setDocuments(prev => [...prev, ...files]);
  };

  const handleRemoveDocument = (index) => {
    setDocuments(prev => prev.filter((_, i) => i !== index));
  };

  const handleVerifyDocuments = async () => {
    console.log('Starting verification...');
    setLoading(true);
    
    // Immediate verification without delay
    console.log('Verification successful, moving to buyer-info step');
    setVerificationResult({ success: true, message: 'Documents verified successfully' });
    setVehicleInfo({
      plateNumber: 'ABC1234',
      engineNumber: 'ENG789456',
      chassisNumber: 'CHS123456789',
      currentOwner: 'Ahmad bin Ali',
      transferFee: 50
    });
    
    setLoading(false);
    // Move to next step immediately
    setStep('buyer-info');
  };

  const handleBuyerInfoSubmit = (e) => {
    e.preventDefault();
    setStep('review');
  };

  const handleProceedToPayment = () => {
    setStep('payment');
  };

  const handlePayment = async (method) => {
    setLoading(true);
    try {
      const auth = JSON.parse(localStorage.getItem('auth') || '{}');
      const sessionId = auth.sessionId;

      const result = await mockProcessVehicleTransfer(sessionId, {
        ...vehicleInfo,
        buyerInfo,
        paymentMethod: method
      });

      if (result.success) {
        // Set transfer details
        const transferId = result.transferId || `VT-${Math.floor(Math.random()*99999)}`;
        setTransferDetails({
          method,
          amount: vehicleInfo.transferFee,
          transferId,
          newOwner: buyerInfo.name,
          vehiclePlate: vehicleInfo.plateNumber
        });
        
        // Show success modal
        setShowSuccess(true);
      } else {
        console.error(`Transfer failed: ${result.error}`);
      }
    } catch (error) {
      console.error('Transfer error:', error);
    } finally {
      setLoading(false);
    }
  };

  const steps = [
    { id: 'documents', name: 'Upload Documents', icon: FileText },
    { id: 'verification', name: 'AI Verification', icon: Shield },
    { id: 'buyer-info', name: 'Buyer Details', icon: User },
    { id: 'review', name: 'Review', icon: CheckCircle },
    { id: 'payment', name: 'Payment', icon: Car }
  ];

  return (
    <div className="vehicle-transfer-page">
      <div className="background-effects">
        <div className="floating-shapes">
          <div className="shape shape-1"></div>
          <div className="shape shape-2"></div>
          <div className="shape shape-3"></div>
          <div className="shape shape-4"></div>
        </div>
        <div className="gradient-orbs">
          <div className="orb orb-1"></div>
          <div className="orb orb-2"></div>
          <div className="orb orb-3"></div>
        </div>
      </div>

      <Header />
      <main className="vehicle-transfer-main">
        <div className="vehicle-transfer-content">
          {/* Header Section */}
          <div className="transfer-header">
            <div className="header-icon">
              <Car className="w-8 h-8" />
            </div>
            <div className="header-text">
              <h1 className="transfer-title">Vehicle Ownership Transfer</h1>
              <p className="transfer-subtitle">Complete your vehicle transfer with AI-powered document processing</p>
            </div>
          </div>

          {/* Progress Steps */}
          <div className="progress-container">
            <div className="progress-steps">
              <div className={`progress-step ${step === 'documents' ? 'active' : ''} ${steps.findIndex(s => s.id === step) > 0 ? 'completed' : ''}`}>
                <div className="step-number">1</div>
                <div className="step-info">
                  <h4>Upload</h4>
                  <p>Documents</p>
                </div>
              </div>
              <div className={`progress-step ${step === 'buyer-info' ? 'active' : ''} ${steps.findIndex(s => s.id === step) > 1 ? 'completed' : ''}`}>
                <div className="step-number">2</div>
                <div className="step-info">
                  <h4>Buyer</h4>
                  <p>Details</p>
                </div>
              </div>
              <div className={`progress-step ${step === 'review' ? 'active' : ''} ${steps.findIndex(s => s.id === step) > 2 ? 'completed' : ''}`}>
                <div className="step-number">3</div>
                <div className="step-info">
                  <h4>Review</h4>
                  <p>Details</p>
                </div>
              </div>
              <div className={`progress-step ${step === 'payment' ? 'active' : ''} ${steps.findIndex(s => s.id === step) > 3 ? 'completed' : ''}`}>
                <div className="step-number">4</div>
                <div className="step-info">
                  <h4>Pay</h4>
                  <p>Payment</p>
                </div>
              </div>
            </div>
          </div>

          {/* Step 1: Document Upload */}
          {step === 'documents' && (
            <div className="main-content">
              <div className="content-container">
                <div className="step-content">
                  <div className="step-header">
                    <div className="step-icon">
                      <Upload className="w-8 h-8" />
                    </div>
                    <h3>Upload Required Documents</h3>
                    <p>Please upload all required documents for vehicle transfer verification.</p>
                  </div>

                  <div className="documents-grid">
                    <div className="required-docs">
                      <h4 className="docs-title">
                        <FileText className="w-5 h-5" />
                        Required Documents
                      </h4>
                      <ul className="docs-list">
                        <li className="doc-item">
                          <CheckCircle className="w-4 h-4" />
                          Vehicle Registration Card (Geran)
                        </li>
                        <li className="doc-item">
                          <CheckCircle className="w-4 h-4" />
                          Current Owner's IC
                        </li>
                        <li className="doc-item">
                          <CheckCircle className="w-4 h-4" />
                          Insurance Certificate
                        </li>
                        <li className="doc-item">
                          <CheckCircle className="w-4 h-4" />
                          Road Tax Certificate
                        </li>
                      </ul>
                    </div>

                    <div className="security-features">
                      <h4 className="docs-title">
                        <Shield className="w-5 h-5" />
                        Security Features
                      </h4>
                      <ul className="docs-list">
                        <li className="doc-item">
                          <Bot className="w-4 h-4" />
                          AI Document Verification
                        </li>
                        <li className="doc-item">
                          <Shield className="w-4 h-4" />
                          Fraud Detection
                        </li>
                        <li className="doc-item">
                          <User className="w-4 h-4" />
                          Identity Verification
                        </li>
                        <li className="doc-item">
                          <CheckCircle className="w-4 h-4" />
                          Legal Compliance Check
                        </li>
                      </ul>
                    </div>
                  </div>

                  <div className="upload-section">
                    <div className="upload-area">
                      <Upload className="w-12 h-12 upload-icon" />
                      <h4>Drag & Drop or Click to Upload</h4>
                      <p>Supported formats: PDF, JPG, PNG (Max 10MB each)</p>
                      <input 
                        type="file" 
                        className="file-input" 
                        onChange={handleFileUpload} 
                        multiple
                        accept=".pdf,.jpg,.jpeg,.png"
                      />
                      <button type="button" className="upload-btn">
                        <FileText className="w-5 h-5" />
                        Browse Files
                      </button>
                    </div>
                    
                    {documents.length > 0 && (
                      <div className="uploaded-files">
                        <h4>Uploaded Files ({documents.length})</h4>
                        <div className="file-list">
                          {documents.map((doc, index) => (
                            <div key={index} className="file-item">
                              <FileText className="w-5 h-5 text-blue-500" />
                              <span>{doc.name}</span>
                              <button
                                onClick={() => handleRemoveDocument(index)}
                                className="remove-btn"
                              >
                                ×
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="form-actions">
                    <button 
                      type="button" 
                      className="continue-btn" 
                      onClick={handleVerifyDocuments}
                      disabled={documents.length < 1 || loading}
                      style={{
                        background: documents.length < 1 ? '#9ca3af' : 'linear-gradient(135deg, #3b82f6 0%, #1e40af 100%)',
                        color: 'white',
                        border: 'none',
                        padding: '0.75rem 1.5rem',
                        borderRadius: '0.5rem',
                        fontWeight: '600',
                        cursor: documents.length < 1 ? 'not-allowed' : 'pointer',
                        transition: 'all 0.3s ease',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem'
                      }}
                    >
                      {loading ? (
                        <>
                          <RefreshCw className="w-5 h-5 animate-spin" />
                          AI Verifying...
                        </>
                      ) : (
                        <>
                          <Bot className="w-5 h-5" />
                          Verify with AI
                          <ArrowLeft className="w-5 h-5 rotate-180" />
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Buyer Information */}
          {step === 'buyer-info' && (
            <div className="main-content">
              <div className="content-container">
                <div className="step-content">
                  <div className="step-header">
                    <div className="step-icon">
                      <User className="w-8 h-8" />
                    </div>
                    <h3>Enter Buyer Information</h3>
                    <p>Please provide the new owner's details for the vehicle transfer.</p>
                  </div>

                  {verificationResult && (
                    <div className="verification-success">
                      <div>
                        <CheckCircle className="w-6 h-6" />
                        <span>Documents verified successfully by AI.</span>
                        <p>Vehicle details extracted and validated.</p>
                      </div>
                    </div>
                  )}

                  <form onSubmit={handleBuyerInfoSubmit} className="form-grid">
                    <div className="form-group">
                      <label>Buyer Full Name</label>
                      <div className="input-group">
                        <User className="input-icon" />
                        <input
                          type="text"
                          value={buyerInfo.name}
                          onChange={(e) => setBuyerInfo(prev => ({ ...prev, name: e.target.value }))}
                          className="form-input"
                          placeholder="Enter buyer's full name"
                          required
                        />
                      </div>
                    </div>

                    <div className="form-group">
                      <label>Buyer IC Number</label>
                      <div className="input-group">
                        <IdCard className="input-icon" />
                        <input
                          type="text"
                          value={buyerInfo.ic}
                          onChange={(e) => setBuyerInfo(prev => ({ ...prev, ic: e.target.value }))}
                          className="form-input"
                          placeholder="850123-14-5678"
                          required
                        />
                      </div>
                    </div>

                    <div className="form-group">
                      <label>Phone Number</label>
                      <div className="input-group">
                        <Phone className="input-icon" />
                        <input
                          type="tel"
                          value={buyerInfo.phone}
                          onChange={(e) => setBuyerInfo(prev => ({ ...prev, phone: e.target.value }))}
                          className="form-input"
                          placeholder="e.g. 012-3456789"
                          required
                        />
                      </div>
                    </div>

                    <div className="form-group">
                      <label>Address</label>
                      <div className="input-group">
                        <MapPin className="input-icon" />
                        <input
                          type="text"
                          value={buyerInfo.address}
                          onChange={(e) => setBuyerInfo(prev => ({ ...prev, address: e.target.value }))}
                          className="form-input"
                          placeholder="Enter buyer's address"
                          required
                        />
                      </div>
                    </div>

                    <div className="form-actions">
                      <button
                        type="button"
                        onClick={() => setStep('documents')}
                        className="back-btn"
                      >
                        <ArrowLeft className="w-5 h-5" />
                        Back to Documents
                      </button>
                      <button
                        type="button"
                        onClick={() => setStep('review')}
                        className="continue-btn"
                      >
                        Continue to Review
                        <ArrowLeft className="w-5 h-5 rotate-180" />
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Review & Confirm */}
          {step === 'review' && (
            <div className="main-content">
              <div className="content-container">
                <div className="step-content">
                  <div className="step-header">
                    <div className="step-icon">
                      <CheckCircle className="w-8 h-8" />
                    </div>
                    <h3>Review Transfer Details</h3>
                    <p>Please review all information before proceeding to payment.</p>
                  </div>

                  <div className="review-grid">
                    <div className="review-section">
                      <h4 className="review-title">
                        <Car className="w-5 h-5" />
                        Vehicle Information
                      </h4>
                      <div className="review-details">
                        <div className="detail-item">
                          <span>Plate Number:</span>
                          <span>{vehicleInfo.plateNumber}</span>
                        </div>
                        <div className="detail-item">
                          <span>Engine Number:</span>
                          <span>{vehicleInfo.engineNumber}</span>
                        </div>
                        <div className="detail-item">
                          <span>Chassis Number:</span>
                          <span>{vehicleInfo.chassisNumber}</span>
                        </div>
                        <div className="detail-item">
                          <span>Current Owner:</span>
                          <span>{vehicleInfo.currentOwner}</span>
                        </div>
                      </div>
                    </div>

                    <div className="review-section">
                      <h4 className="review-title">
                        <User className="w-5 h-5" />
                        New Owner Information
                      </h4>
                      <div className="review-details">
                        <div className="detail-item">
                          <span>Name:</span>
                          <span>{buyerInfo.name}</span>
                        </div>
                        <div className="detail-item">
                          <span>IC Number:</span>
                          <span>{buyerInfo.ic}</span>
                        </div>
                        <div className="detail-item">
                          <span>Phone:</span>
                          <span>{buyerInfo.phone}</span>
                        </div>
                        <div className="detail-item">
                          <span>Address:</span>
                          <span>{buyerInfo.address}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="payment-summary">
                    <h4 className="summary-title">Transfer Summary</h4>
                    <div className="summary-item">
                      <span>Transfer Fee</span>
                      <span>RM {vehicleInfo.transferFee}</span>
                    </div>
                    <div className="summary-item total">
                      <span>Total Amount</span>
                      <span>RM {vehicleInfo.transferFee}</span>
                    </div>
                  </div>

                  <div className="form-actions">
                    <button
                      onClick={() => setStep('buyer-info')}
                      className="back-btn"
                    >
                      <ArrowLeft className="w-5 h-5" />
                      Back to Buyer Info
                    </button>
                    <button
                      onClick={handleProceedToPayment}
                      className="continue-btn"
                    >
                      Proceed to Payment
                      <ArrowLeft className="w-5 h-5 rotate-180" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 4: Payment */}
          {step === 'payment' && (
            <div className="main-content">
              <div className="content-container">
                <div className="step-content">
                  <div className="step-header">
                    <div className="step-icon">
                      <CreditCard className="w-8 h-8" />
                    </div>
                    <h3>Complete Payment</h3>
                    <p>Select your preferred payment method to complete the vehicle transfer.</p>
                  </div>

                  <div className="payment-summary">
                    <h4 className="summary-title">Payment Summary</h4>
                    <div className="summary-item">
                      <span>Vehicle Transfer Fee</span>
                      <span>RM {vehicleInfo.transferFee}</span>
                    </div>
                    <div className="summary-item total">
                      <span>Total Amount</span>
                      <span>RM {vehicleInfo.transferFee}</span>
                    </div>
                  </div>

                  <div className="payment-methods">
                    <button
                      onClick={() => handlePayment('FPX')}
                      disabled={loading}
                      className="payment-method"
                    >
                      <Smartphone className="w-6 h-6" />
                      <span>FPX (Online Banking)</span>
                    </button>

                    <button
                      onClick={() => handlePayment('Credit Card')}
                      disabled={loading}
                      className="payment-method"
                    >
                      <CreditCard className="w-6 h-6" />
                      <span>Credit/Debit Card</span>
                    </button>

                    <button
                      onClick={() => handlePayment('E-Wallet')}
                      disabled={loading}
                      className="payment-method"
                    >
                      <Wallet className="w-6 h-6" />
                      <span>E-Wallet</span>
                    </button>
                  </div>

                  <div className="form-actions">
                    <button
                      onClick={() => setStep('review')}
                      className="back-btn"
                    >
                      <ArrowLeft className="w-5 h-5" />
                      Back to Review
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Success Modal */}
          {showSuccess && transferDetails && (
            <div className="payment-modal">
              <div className="modal-content">
                <div className="modal-header">
                  <div className="success-icon">
                    <CheckCircle className="w-12 h-12 text-green-500" />
                  </div>
                  <h3 className="modal-title text-green-600">Transfer Successful!</h3>
                  <p className="modal-subtitle">Your vehicle ownership transfer has been completed successfully</p>
                </div>
                <div className="payment-details">
                  <div className="detail-row">
                    <span className="detail-label">Payment Method:</span>
                    <span className="detail-value">{transferDetails.method}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">Amount Paid:</span>
                    <span className="detail-value">RM {transferDetails.amount}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">New Owner:</span>
                    <span className="detail-value">{transferDetails.newOwner}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">Vehicle Plate:</span>
                    <span className="detail-value">{transferDetails.vehiclePlate}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">Transfer ID:</span>
                    <span className="detail-value receipt-id">{transferDetails.transferId}</span>
                  </div>
                </div>
                <div className="modal-footer">
                  <button 
                    onClick={() => navigate('/dashboard')} 
                    className="success-button"
                  >
                    <Home className="w-5 h-5" />
                    Back to Dashboard
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default VehicleTransferPage;
