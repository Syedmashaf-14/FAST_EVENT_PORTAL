import 'bootstrap/dist/css/bootstrap.min.css';
import React from 'react';
import { Navbar, Container, Badge } from 'react-bootstrap';
const CustomNavbar = ({ totalRegistrations }) => {
  return (
    <Navbar bg="dark" variant="dark" expand="lg" className="shadow-sm">
      <Container>
        <Navbar.Brand href="#home">FAST Fest 2026</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav" className="justify-content-end">
          <Navbar.Text className="text-white">
            Live Registrations: <Badge bg="primary" className="ms-2">{totalRegistrations}</Badge>
          </Navbar.Text>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default CustomNavbar;