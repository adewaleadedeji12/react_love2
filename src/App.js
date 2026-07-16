
import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Container, Card, Button } from 'react-bootstrap';
import './App.css';


import Name from './Name';
import Price from './Price';
import Description from './Description';
import Image from './Image';
import Product from './product';


// Define your first name variable (leave empty "" to test the fallback "Hello, there!")
const firstName = "Oladipo"; 


const greetingImage = "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80";

function App() {
  return (
    <Container className="d-flex flex-column align-items-center justify-content-center min-vh-100 py-5 bg-light-custom">
      
      {/* Product Card */}
      <Card className="product-card shadow-lg border-0 mb-4" style={{ width: '22rem', borderRadius: '16px', overflow: 'hidden' }}>
        <div className="p-3 bg-white">
          <Image />
        </div>
        <Card.Body className="pt-0">
          <div className="d-flex justify-content-between align-items-center my-3">
            <Name />
            <Price />
          </div>
          <Description />
          <Button variant="dark" className="w-100 py-2 btn-custom" style={{ borderRadius: '8px', fontWeight: 'bold' }}>
            Add to Cart
          </Button>
        </Card.Body>
      </Card>

      {/* Greeting Section */}
      <div className="text-center greeting-section p-3">
        <h2 className="greeting-text">
          {firstName ? `Hello, ${firstName}!` : "Hello, there!"}
        </h2>
        {firstName && (
          <img 
            src={greetingImage} 
            alt="User profile" 
            className="rounded-circle shadow-sm mt-2 profile-avatar"
            style={{ width: '60px', height: '60px', objectFit: 'cover', border: '3px solid #fff' }}
          />
        )}
      </div>

    </Container>
  );
}

export default App;