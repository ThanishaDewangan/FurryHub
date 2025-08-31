import React from 'react';
import { Card, Button, Badge } from 'react-bootstrap';

const PetCard = ({ pet, onEdit, onDelete }) => {
  const getPetIcon = (type) => {
    const icons = {
      Dog: 'fas fa-dog',
      Cat: 'fas fa-cat',
      Bird: 'fas fa-dove',
      Fish: 'fas fa-fish',
      Rabbit: 'fas fa-rabbit-fast',
      default: 'fas fa-paw'
    };
    return icons[type] || icons.default;
  };

  return (
    <Card className="pet-card h-100">
      <Card.Body className="text-center">
        <div className="pet-avatar">
          <i className={getPetIcon(pet.type)}></i>
        </div>

        <Card.Title>{pet.name}</Card.Title>

        <div className="mb-3">
          <Badge bg="primary" className="me-1">{pet.type}</Badge>
          {pet.breed && <Badge bg="secondary">{pet.breed}</Badge>}
        </div>

        <div className="text-start">
          {pet.age && <p className="mb-1"><strong>Age:</strong> {pet.age} years</p>}
          {pet.weight && <p className="mb-1"><strong>Weight:</strong> {pet.weight} lbs</p>}
          {pet.gender && <p className="mb-1"><strong>Gender:</strong> {pet.gender}</p>}
        </div>

        {pet.notes && (
          <Card.Text className="text-muted small mt-2">
            {pet.notes}
          </Card.Text>
        )}

        <div className="mt-3">
          <Button 
            variant="outline-primary" 
            size="sm" 
            onClick={() => onEdit(pet)}
            className="me-2"
          >
            <i className="fas fa-edit"></i> Edit
          </Button>
          <Button 
            variant="outline-danger" 
            size="sm" 
            onClick={() => onDelete(pet.id)}
          >
            <i className="fas fa-trash"></i> Delete
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
};

export default PetCard;
