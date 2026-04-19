import React, { useState } from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import CustomNavbar from './components/Navbar';
import EventCard from './components/EventCard';
import Footer from './components/Footer';
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  // 1. Existing State
  const [totalRegistrations, setTotalRegistrations] = useState(0);
  const [registeredEvents, setRegisteredEvents] = useState([]);
  
  // 2. NEW State for Task 5: Filtering
  const [activeFilter, setActiveFilter] = useState('All');

  const events = [
    { id: 1, title: "Coding Competition", desc: "Solve algorithmic problems under time pressure", category: "Tech", seats: 2 },
    { id: 2, title: "Gaming Tournament", desc: "Compete in multiplayer games", category: "Sports", seats: 1 },
    { id: 3, title: "Singing Competition", desc: "Showcase your vocal talent", category: "Arts", seats: 3 },
    { id: 4, title: "Hackathon", desc: "Build a project in 24 hours", category: "Tech", seats: 2 },
    { id: 5, title: "Debate Competition", desc: "Argue and persuade on trending topics", category: "Arts", seats: 1 }
  ];

  const handleGlobalRegistration = (eventTitle) => {
    setTotalRegistrations(prevTotal => prevTotal + 1);
    setRegisteredEvents(prevEvents => [...prevEvents, eventTitle]);
  };

  // 3. Derived variable: Filter the events array before rendering it
  const filteredEvents = activeFilter === 'All' 
    ? events 
    : events.filter(event => event.category === activeFilter);

  // Array of categories for easy button generation
  const categories = ['All', 'Tech', 'Sports', 'Arts'];

  return (
    <div className="d-flex flex-column min-vh-100 bg-light">
      <CustomNavbar totalRegistrations={totalRegistrations} />
      
      <Container className="flex-grow-1 py-4">
        
        {/* TASK 5 Requirements: Stats at the top */}
        <div className="text-center mb-4">
          <h4>Total Registrations: {totalRegistrations}</h4>
          
          {/* Dynamically display registered event titles below the count */}
          {registeredEvents.length > 0 && (
            <ul className="list-unstyled text-success fw-bold">
              {registeredEvents.map((title, index) => (
                <li key={index}>✓ {title}</li>
              ))}
            </ul>
          )}
        </div>

        <h2 className="mb-4 text-center">Upcoming Events</h2>

        {/* TASK 5 Requirements: Filter Buttons */}
        <div className="d-flex justify-content-center gap-2 mb-4">
          {categories.map(category => (
            <Button 
              key={category}
              // Highlight the active button dynamically
              variant={activeFilter === category ? "primary" : "outline-primary"}
              onClick={() => setActiveFilter(category)}
            >
              {category}
            </Button>
          ))}
        </div>

        <Row className="g-4 mb-5">
          {/* Change `events.map` to `filteredEvents.map` so the UI reacts to the state */}
          {filteredEvents.map((event) => (
            <Col xs={12} lg={4} key={event.id}>
              <EventCard
                title={event.title}
                desc={event.desc}
                category={event.category}
                seats={event.seats}
                onRegister={handleGlobalRegistration}
              />
            </Col>
          ))}
        </Row>
      </Container>

      <Footer />
    </div>
  );
}

export default App;