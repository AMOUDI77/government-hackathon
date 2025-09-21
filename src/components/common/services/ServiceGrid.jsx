import React from 'react';
import ServiceCard from './ServiceCard.jsx';

const ServiceGrid = ({ services }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {services.map((s) => (
        <ServiceCard key={s.key} {...s} />
      ))}
    </div>
  );
};

export default ServiceGrid;


