import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  FileText, 
  Camera, 
  Upload, 
  CheckCircle, 
  Bot,
  Download,
  RefreshCw,
  Clock,
  Calendar,
  CreditCard,
  Smartphone,
  Mail,
  User,
  IdCard,
  Car,
  MapPin,
  Phone,
  Globe,
  Brain,
  File,
  Home
} from 'lucide-react';

const LicenseRenewalPage = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [formData, setFormData] = useState({
    licenseNumber: '',
    fullName: '',
    email: '',
    phone: '',
    address: '',
    expiryDate: '',
    licenseType: 'driving',
    paymentMethod: 'credit'
  });

  const steps = [
    { id: 1, title: 'License Information', icon: FileText, description: 'Enter your license details' },
    { id: 2, title: 'Document Upload', icon: Upload, description: 'Upload required documents' },
    { id: 3, title: 'AI Verification', icon: Bot, description: 'AI-powered document verification' },
    { id: 4, title: 'Payment', icon: CreditCard, description: 'Secure payment processing' },
    { id: 5, title: 'Confirmation', icon: CheckCircle, description: 'Review and confirm' }
  ];

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleFileUpload = (e) => {
    const files = Array.from(e.target.files);
    setUploadedFiles([...uploadedFiles, ...files]);
  };

  const handleNext = () => {
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = async () => {
    setIsProcessing(true);
    // Simulate AI processing
    await new Promise(resolve => setTimeout(resolve, 3000));
    setIsProcessing(false);
    setCurrentStep(5);
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
  return (
          <div className="step-content">
            <div className="step-header">
              <div className="step-icon">
                <FileText className="w-8 h-8" />
              </div>
              <h3>License Information</h3>
              <p>Please provide your current license details</p>
          </div>

            <div className="form-grid">
              <div className="form-group">
                <label>License Number</label>
                <div className="input-group">
                  <IdCard className="w-5 h-5 input-icon" />
                  <input
                    type="text"
                    name="licenseNumber"
                    value={formData.licenseNumber}
                    onChange={handleInputChange}
                    placeholder="Enter your license number"
                    className="form-input"
                  />
                </div>
                </div>
                
              <div className="form-group">
                <label>Full Name</label>
                <div className="input-group">
                  <User className="w-5 h-5 input-icon" />
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    placeholder="Enter your full name"
                    className="form-input"
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Email Address</label>
                <div className="input-group">
                  <Mail className="w-5 h-5 input-icon" />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="Enter your email"
                    className="form-input"
                  />
                </div>
                </div>
                
              <div className="form-group">
                <label>Phone Number</label>
                <div className="input-group">
                  <Phone className="w-5 h-5 input-icon" />
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="Enter your phone number"
                    className="form-input"
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Address</label>
                <div className="input-group">
                  <MapPin className="w-5 h-5 input-icon" />
                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    placeholder="Enter your address"
                    className="form-input"
                  />
                </div>
              </div>

              <div className="form-group">
                <label>License Type</label>
                <div className="input-group">
                  <Car className="w-5 h-5 input-icon" />
                  <select
                    name="licenseType"
                    value={formData.licenseType}
                    onChange={handleInputChange}
                    className="form-select"
                  >
                    <option value="driving">Driving License</option>
                    <option value="motorcycle">Motorcycle License</option>
                    <option value="commercial">Commercial License</option>
                    <option value="heavy">Heavy Vehicle License</option>
                  </select>
                </div>
                </div>

              <div className="form-group">
                <label>Expiry Date</label>
                <div className="input-group">
                  <Calendar className="w-5 h-5 input-icon" />
                  <input
                    type="date"
                    name="expiryDate"
                    value={formData.expiryDate}
                    onChange={handleInputChange}
                    className="form-input"
                  />
                </div>
              </div>
            </div>
            
            <div className="form-actions">
              <button type="button" className="continue-btn" onClick={handleNext}>
                Continue
                <ArrowLeft className="w-5 h-5 rotate-180" />
              </button>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="step-content">
            <div className="step-header">
              <div className="step-icon">
                <Upload className="w-8 h-8" />
              </div>
              <h3>Document Upload</h3>
              <p>Upload the required documents for verification</p>
              </div>

            <div className="upload-section">
              <div className="upload-area">
                <div className="upload-icon">
                  <Camera className="w-12 h-12" />
                </div>
                <h4>Upload Documents</h4>
                <p>Drag and drop files here or click to browse</p>
                <input
                  type="file"
                  multiple
                  accept="image/*,.pdf"
                  onChange={handleFileUpload}
                  className="file-input"
                />
                <button className="upload-btn">
                  <Upload className="w-5 h-5" />
                  Choose Files
                        </button>
              </div>

              <div className="uploaded-files">
                <h4>Uploaded Files</h4>
                {uploadedFiles.length > 0 ? (
                  <div className="file-list">
                    {uploadedFiles.map((file, index) => (
                      <div key={index} className="file-item">
                        <File className="w-5 h-5" />
                        <span>{file.name}</span>
                        <CheckCircle className="w-5 h-5 text-green-500" />
                      </div>
                    ))}
                    </div>
                ) : (
                  <p className="no-files">No files uploaded yet</p>
                )}
              </div>
            </div>
            
            <div className="form-actions">
              <button type="button" className="continue-btn" onClick={handleNext}>
                Continue
                <ArrowLeft className="w-5 h-5 rotate-180" />
              </button>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="step-content">
            <div className="step-header">
              <div className="step-icon">
                <Bot className="w-8 h-8" />
              </div>
              <h3>AI Verification</h3>
              <p>Our AI is analyzing your documents</p>
                  </div>

            <div className="ai-verification">
              <div className="ai-process">
                <div className="ai-brain">
                  <Brain className="w-16 h-16" />
                </div>
                <h4>AI Document Analysis</h4>
                <p>Verifying document authenticity and extracting information</p>
                
                <div className="verification-steps">
                  <div className="verification-step completed">
                    <CheckCircle className="w-5 h-5" />
                    <span>Document Quality Check</span>
                    </div>
                  <div className="verification-step completed">
                    <CheckCircle className="w-5 h-5" />
                    <span>Text Recognition (OCR)</span>
                    </div>
                  <div className="verification-step completed">
                    <CheckCircle className="w-5 h-5" />
                    <span>Data Extraction</span>
                    </div>
                  <div className="verification-step active">
                    <RefreshCw className="w-5 h-5" />
                    <span>Security Verification</span>
                    </div>
                  <div className="verification-step">
                    <Clock className="w-5 h-5" />
                    <span>Final Validation</span>
                  </div>
                </div>

                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: '75%' }}></div>
                </div>
              </div>
            </div>
            
            <div className="form-actions">
              <button type="button" className="continue-btn" onClick={handleNext}>
                Continue
                <ArrowLeft className="w-5 h-5 rotate-180" />
              </button>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="step-content">
            <div className="step-header">
              <div className="step-icon">
                <CreditCard className="w-8 h-8" />
              </div>
              <h3>Payment</h3>
              <p>Choose your payment method</p>
            </div>

            <div className="payment-section">
              <div className="payment-methods">
                <div className="payment-method active">
                  <CreditCard className="w-6 h-6" />
                  <span>Credit Card</span>
                </div>
                <div className="payment-method">
                  <Smartphone className="w-6 h-6" />
                  <span>Mobile Payment</span>
                </div>
                <div className="payment-method">
                  <Globe className="w-6 h-6" />
                  <span>Online Banking</span>
                </div>
              </div>

              <div className="payment-form">
                <div className="form-group">
                  <label>Card Number</label>
                  <input
                    type="text"
                    placeholder="1234 5678 9012 3456"
                    className="form-input"
                  />
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Expiry Date</label>
                    <input
                      type="text"
                      placeholder="MM/YY"
                      className="form-input"
                    />
                      </div>
                  <div className="form-group">
                    <label>CVV</label>
                    <input
                      type="text"
                      placeholder="123"
                      className="form-input"
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label>Cardholder Name</label>
                  <input
                    type="text"
                    placeholder="John Doe"
                    className="form-input"
                  />
                </div>
              </div>

              <div className="payment-summary">
                <div className="summary-item">
                  <span>License Renewal Fee</span>
                  <span>RM 50.00</span>
                </div>
                <div className="summary-item">
                  <span>Processing Fee</span>
                  <span>RM 5.00</span>
                </div>
                <div className="summary-item total">
                  <span>Total Amount</span>
                  <span>RM 55.00</span>
                </div>
              </div>
            </div>
          </div>
        );

      case 5:
        return (
          <div className="step-content">
            <div className="step-header">
              <div className="step-icon success">
                <CheckCircle className="w-8 h-8" />
              </div>
              <h3>Confirmation</h3>
              <p>Your license renewal has been processed successfully</p>
            </div>

            <div className="confirmation-section">
              <div className="success-animation">
                <div className="success-circle">
                  <CheckCircle className="w-16 h-16" />
                </div>
              </div>

              <div className="confirmation-details">
                <h4>Renewal Details</h4>
                <div className="detail-item">
                  <span>License Number:</span>
                  <span>{formData.licenseNumber}</span>
                </div>
                <div className="detail-item">
                  <span>New Expiry Date:</span>
                  <span>December 31, 2026</span>
                </div>
                <div className="detail-item">
                  <span>Transaction ID:</span>
                  <span>LR-2024-001234</span>
                </div>
                <div className="detail-item">
                  <span>Amount Paid:</span>
                  <span>RM 55.00</span>
                </div>
              </div>

              <div className="confirmation-actions">
                <button className="btn-primary">
                  <Download className="w-5 h-5" />
                  Download Certificate
                </button>
                <button className="btn-secondary">
                  <Mail className="w-5 h-5" />
                  Email Receipt
                </button>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="license-renewal-page">
      {/* Header */}
      <div className="page-header">
        <button className="back-btn" onClick={() => navigate('/dashboard')}>
          <ArrowLeft className="w-5 h-5" />
          Back to Dashboard
        </button>
        <div className="header-content">
          <h1>License Renewal</h1>
          <p>AI-powered license renewal with instant verification</p>
        </div>
              </div>

      {/* Progress Steps */}
      <div className="progress-container">
        <div className="progress-steps">
          {steps.map((step, index) => (
            <div
              key={step.id}
              className={`progress-step ${currentStep >= step.id ? 'active' : ''} ${currentStep > step.id ? 'completed' : ''}`}
            >
              <div className="step-number">
                {currentStep > step.id ? (
                  <CheckCircle className="w-5 h-5" />
                ) : (
                  <span>{step.id}</span>
                )}
              </div>
              <div className="step-info">
                <h4>{step.title}</h4>
                <p>{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="main-content">
        <div className="content-container">
          {renderStepContent()}
        </div>
      </div>

      {/* Footer Actions */}
      <div className="footer-actions">
        <div className="action-buttons">
          {currentStep > 1 && currentStep < 5 && (
            <button className="btn-secondary" onClick={handlePrevious}>
              <ArrowLeft className="w-5 h-5" />
              Previous
            </button>
          )}
          
          {currentStep < 4 && (
            <button className="btn-primary" onClick={handleNext}>
              Next
              <ArrowLeft className="w-5 h-5 rotate-180" />
            </button>
          )}
          
          {currentStep === 4 && (
            <button className="btn-primary" onClick={handleSubmit} disabled={isProcessing}>
              {isProcessing ? (
                <>
                  <RefreshCw className="w-5 h-5 animate-spin" />
                  Processing...
                </>
              ) : (
                <>
                  <CheckCircle className="w-5 h-5" />
                  Complete Renewal
                </>
              )}
            </button>
          )}
          
          {currentStep === 5 && (
            <button className="btn-primary" onClick={() => navigate('/dashboard')}>
              <Home className="w-5 h-5" />
              Back to Dashboard
            </button>
          )}
        </div>
      </div>

      {/* Background Effects */}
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
    </div>
  );
};

export default LicenseRenewalPage;