import React, { useState } from 'react';
import { Card, Button, Badge } from 'react-bootstrap';

const EventCard = ({ title, desc, category, seats, onRegister }) => {
  const [seatsLeft, setSeatsLeft] = useState(seats);
  const [isRegistered, setIsRegistered] = useState(false);

  const handleRegister = () => {
    if (!isRegistered && seatsLeft > 0) {
      setIsRegistered(true);
      setSeatsLeft(prevSeats => prevSeats - 1);
      onRegister(title); 
    }
  };

  return (
    // Added dynamic border color to match the assignment example
    <Card border={isRegistered ? "success" : "primary"} className="h-100 shadow-sm">
      <Card.Body className="d-flex flex-column">
        
        <Card.Title className="fw-bold">{title}</Card.Title>
        
        <div className="mb-2">
          {/* Changed badge color to secondary based on the example */}
          <Badge bg="secondary">{category}</Badge>
        </div>
        
        <Card.Text className="text-muted flex-grow-1">
          {desc}
        </Card.Text>
        
        <Card.Text className="fw-bold">
          Seats Left: {seatsLeft}
        </Card.Text>
        
        <Button 
          // Changed to match the exact primary/success toggle from the example
          variant={isRegistered ? "success" : "primary"} 
          disabled={isRegistered || seatsLeft === 0}
          onClick={handleRegister}
          className="mt-auto w-100"
        >
          {isRegistered ? "Registered" : seatsLeft === 0 ? "Full" : "Register"}
        </Button>
      </Card.Body>
    </Card>
  );
};

export default EventCard;