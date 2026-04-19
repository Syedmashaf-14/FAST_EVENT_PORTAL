import React from 'react';
import { Container } from 'react-bootstrap';

const Footer = () => {
  return (
    <footer className="bg-light py-3 mt-auto border-top text-center">
      <Container>
        <p className="mb-0 text-muted small">
          &copy; 2026 FAST National University of Computer & Emerging Sciences. All rights reserved.
        </p>
      </Container>
    </footer>
  );
};

export default Footer;