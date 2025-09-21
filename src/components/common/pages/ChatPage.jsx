import React from 'react';
import { useParams } from 'react-router-dom';
import Header from '../Header.jsx';
import Footer from '../Footer.jsx';
import ChatInterface from '../chat/ChatInterface.jsx';

const ChatPage = () => {
  const { service } = useParams();
  return (
    <div className="page-container">
      <Header />
      <main className="page-main">
        <div className="page-content">
          <h1 className="page-title">{service?.toUpperCase()} Assistant</h1>
          <p className="page-subtitle">AI-powered support for your government service needs</p>
          <ChatInterface service={service} />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default ChatPage;

