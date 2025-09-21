import React from 'react';

const ServiceCard = ({ title, description, icon: Icon, cta, onClick }) => {
  return (
    <div className="page-card">
      <div className="flex items-center gap-3 mb-4">
        {Icon ? (
          <div className="w-10 h-10 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center">
            <Icon className="w-5 h-5" />
          </div>
        ) : null}
        <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
      </div>
      <p className="text-gray-600 mb-6 text-lg leading-relaxed">{description}</p>
      <button onClick={onClick} className="btn-primary w-full py-3 text-lg font-semibold">
        {cta || 'Open'}
      </button>
    </div>
  );
};

export default ServiceCard;



