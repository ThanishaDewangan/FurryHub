import React from 'react';
import { Card } from 'react-bootstrap';

const ServiceCard = ({ service, onClick }) => {
  return (
    <Card className="service-card h-100" onClick={() => onClick(service)}>
      <Card.Body className="text-center">
        <div className="service-icon">
          <i className={service.icon || 'fas fa-paw'}></i>
        </div>
        <Card.Title>{service.name}</Card.Title>
        <Card.Text className="text-muted">
          {service.description}
        </Card.Text>
        <div className="mt-auto">
          <h5 className="text-primary">
            {service.price > 0 ? `$${service.price}` : 'Free'}
          </h5>
          <small className="text-muted">{service.duration}</small>
        </div>
      </Card.Body>
    </Card>
  );
};

export default ServiceCard;
