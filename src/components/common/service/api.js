// API service for government services
const API_BASE_URL = process.env.REACT_APP_API_URL || 'https://your-api-gateway-url.amazonaws.com/prod';
const USE_MOCK_SERVICES = process.env.REACT_APP_USE_MOCK_SERVICES === 'true' || true;

// Auth endpoints
export const sendOtp = async (ic, phone) => {
  if (USE_MOCK_SERVICES) {
    console.log(`Mock: Sending OTP to ${phone}`);
    await new Promise(resolve => setTimeout(resolve, 500));
    return { success: true, session: 'mock-session-id' };
  }
  
  const response = await fetch(`${API_BASE_URL}/auth/send-otp`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ic, phone })
  });
  return response.json();
};

export const verifyOtp = async (ic, phone, otp) => {
  if (USE_MOCK_SERVICES) {
    console.log(`Mock: Verifying OTP ${otp} for ${phone}`);
    await new Promise(resolve => setTimeout(resolve, 500));
    
    if (otp === '123456') {
      return { success: true, tokens: { AccessToken: 'mock-token' } };
    } else {
      return { success: false, error: 'Invalid OTP' };
    }
  }
  
  const response = await fetch(`${API_BASE_URL}/auth/verify`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ic, phone, otp })
  });
  return response.json();
};

// Chat endpoint
export const sendChatMessage = async (sessionId, service, message, attachments = []) => {
  if (USE_MOCK_SERVICES) {
    return await mockSendChatMessage(sessionId, service, message, attachments);
  }
  
  const response = await fetch(`${API_BASE_URL}/chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ sessionId, service, message, attachments })
  });
  return response.json();
};

// License renewal with AI verification
export const verifyLicenseDocuments = async (sessionId, documents) => {
  if (USE_MOCK_SERVICES) {
    return await mockVerifyLicenseDocuments(sessionId, documents);
  }
  
  const formData = new FormData();
  formData.append('sessionId', sessionId);
  documents.forEach((doc, index) => {
    formData.append(`document_${index}`, doc);
  });

  const response = await fetch(`${API_BASE_URL}/license/verify-documents`, {
    method: 'POST',
    body: formData
  });
  return response.json();
};

export const processLicenseRenewal = async (sessionId, licenseData) => {
  const response = await fetch(`${API_BASE_URL}/license/renew`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ sessionId, ...licenseData })
  });
  return response.json();
};

// Fines endpoints
export const getFines = async (sessionId) => {
  if (USE_MOCK_SERVICES) {
    // Return mock fines data
    return {
      success: true,
      fines: [
        {
          id: 'F001',
          violation: 'Speeding (80km/h in 60km/h zone)',
          location: 'Jalan Ampang, Kuala Lumpur',
          date: '2024-01-15',
          amount: 150,
          status: 'unpaid',
          dueDate: '2024-02-15'
        },
        {
          id: 'F002',
          violation: 'Parking in No Parking Zone',
          location: 'Jalan Bukit Bintang, Kuala Lumpur',
          date: '2024-01-20',
          amount: 100,
          status: 'unpaid',
          dueDate: '2024-02-20'
        },
        {
          id: 'F003',
          violation: 'Running Red Light',
          location: 'Jalan Sultan Ismail, Kuala Lumpur',
          date: '2024-01-10',
          amount: 300,
          status: 'paid',
          dueDate: '2024-02-10'
        }
      ]
    };
  }
  
  const response = await fetch(`${API_BASE_URL}/fines?sessionId=${sessionId}`);
  return response.json();
};

export const payFines = async (sessionId, fineIds, paymentMethod) => {
  if (USE_MOCK_SERVICES) {
    console.log(`Mock: Processing payment for fines ${fineIds.join(', ')} using ${paymentMethod}`);
    await new Promise(resolve => setTimeout(resolve, 2000));
    return {
      success: true,
      paymentId: `PAY-${Date.now()}`,
      message: 'Payment processed successfully (mock)'
    };
  }
  
  const response = await fetch(`${API_BASE_URL}/fines/pay`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ sessionId, fineIds, paymentMethod })
  });
  return response.json();
};

// Vehicle transfer endpoints
export const verifyTransferDocuments = async (sessionId, documents) => {
  const formData = new FormData();
  formData.append('sessionId', sessionId);
  documents.forEach((doc, index) => {
    formData.append(`document_${index}`, doc);
  });

  const response = await fetch(`${API_BASE_URL}/transfer/verify-documents`, {
    method: 'POST',
    body: formData
  });
  return response.json();
};

export const processTransfer = async (sessionId, transferData) => {
  const response = await fetch(`${API_BASE_URL}/transfer/process`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ sessionId, ...transferData })
  });
  return response.json();
};

// Mock API calls for demonstration (when backend is not ready)
export const mockVerifyLicenseDocuments = async (sessionId, documents) => {
  console.log(`Mock API: Verifying ${documents.length} license documents for session ${sessionId}`);
  await new Promise(resolve => setTimeout(resolve, 2500)); // Simulate AI processing time
  
  if (documents.length < 2) {
    return { success: false, error: 'Please upload at least 2 documents (License and IC).' };
  }

  const mockLicenseInfo = {
    licenseNumber: 'D12345678',
    expiryDate: '2025-12-31',
    years: 5,
    fee: 150
  };

  return {
    success: true,
    message: 'Documents verified successfully by AI.',
    licenseInfo: mockLicenseInfo
  };
};

export const mockProcessLicenseRenewal = async (sessionId, licenseDetails) => {
  console.log(`Mock API: Processing license renewal for session ${sessionId}`, licenseDetails);
  await new Promise(resolve => setTimeout(resolve, 2000));
  
  const newExpiryDate = new Date(licenseDetails.expiryDate);
  newExpiryDate.setFullYear(newExpiryDate.getFullYear() + licenseDetails.years);

  return {
    success: true,
    receiptId: `LR-${Date.now()}`,
    newExpiryDate: newExpiryDate.toISOString().split('T')[0],
    message: 'License renewal processed successfully (mock).'
  };
};

export const mockVerifyTransferDocuments = async (sessionId, documents) => {
  console.log(`Mock API: Verifying ${documents.length} transfer documents for session ${sessionId}`);
  await new Promise(resolve => setTimeout(resolve, 2000));
  
  if (documents.length < 1) {
    return { success: false, error: 'Please upload at least one document to proceed.' };
  }

  const mockVehicleInfo = {
    plateNumber: 'ABC1234',
    engineNumber: 'ENG789456',
    chassisNumber: 'CHS123456789',
    currentOwner: 'Ahmad bin Ali',
    transferFee: 50
  };

  return {
    success: true,
    message: 'Vehicle documents verified successfully by AI.',
    vehicleInfo: mockVehicleInfo
  };
};

export const mockProcessVehicleTransfer = async (sessionId, transferDetails) => {
  console.log(`Mock API: Processing vehicle transfer for session ${sessionId}`, transferDetails);
  await new Promise(resolve => setTimeout(resolve, 2500));
  
  const transferId = `VT-${Date.now()}`;

  return {
    success: true,
    transferId,
    newOwner: transferDetails.buyerInfo.name,
    message: 'Vehicle ownership transfer completed successfully (mock).'
  };
};

// Mock Chat API
export const mockSendChatMessage = async (sessionId, service, message, attachments = []) => {
  console.log(`Mock API: Chatting for service ${service} with message: ${message}`);
  await new Promise(resolve => setTimeout(resolve, 1500));
  
  // Smart AI responses based on service and message content
  let response = '';
  
  if (service === 'transfer') {
    if (message.toLowerCase().includes('document') || message.toLowerCase().includes('geran')) {
      response = 'I can help you with vehicle transfer documents. You need to upload: 1) Vehicle Registration Card (Geran), 2) Current Owner IC, 3) Insurance Certificate, and 4) Road Tax Certificate. Our AI will verify all documents automatically.';
    } else if (message.toLowerCase().includes('fee') || message.toLowerCase().includes('cost')) {
      response = 'The vehicle transfer fee is RM 50. This includes government processing fees and AI verification services. Payment can be made via FPX, Credit Card, or E-Wallet.';
    } else if (message.toLowerCase().includes('time') || message.toLowerCase().includes('how long')) {
      response = 'The entire transfer process takes approximately 15-30 minutes with our AI-powered system. This includes document verification, buyer information processing, and payment completion.';
    } else {
      response = 'I\'m here to help you transfer vehicle ownership. I can assist with document requirements, fees, processing time, and guide you through each step. What would you like to know?';
    }
  } else if (service === 'license') {
    if (message.toLowerCase().includes('renew') || message.toLowerCase().includes('expire')) {
      response = 'I can help you renew your driving license. You need to upload your current license and IC. Our AI will verify the documents and process the renewal. The fee is RM 150 for 5 years.';
    } else if (message.toLowerCase().includes('fee') || message.toLowerCase().includes('cost')) {
      response = 'License renewal costs RM 150 for 5 years. This includes AI verification and digital delivery. Payment options include FPX, Credit Card, and E-Wallet.';
    } else {
      response = 'I\'m your license renewal assistant. I can help you understand the process, required documents, fees, and guide you through the renewal. How can I assist you?';
    }
  } else if (service === 'fines') {
    if (message.toLowerCase().includes('pay') || message.toLowerCase().includes('summons')) {
      response = 'I can help you pay your traffic fines. I\'ll show you all outstanding fines and you can select which ones to pay. Payment is instant and secure.';
    } else if (message.toLowerCase().includes('check') || message.toLowerCase().includes('outstanding')) {
      response = 'I\'ll check your outstanding fines right away. This includes speeding tickets, parking violations, and other traffic offenses.';
    } else {
      response = 'I\'m your fines payment assistant. I can help you check outstanding fines, make payments, and provide receipts. What would you like to do?';
    }
  } else {
    response = `Hello! I'm your ${service} assistant. I'm powered by AI and can help you with various government services. How can I assist you today?`;
  }

  return {
    success: true,
    messages: [{ role: 'assistant', text: response }]
  };
};
