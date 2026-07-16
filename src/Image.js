
import React from 'react';
import product from './product';

const Image = () => {
  return (
    <img 
      src={product.image} 
      alt={product.name} 
      className="product-img-elementimg-fluid" 
      style={{ width: '100%', height: '250px', objectFit: 'cover', borderRadius: '8px' }} 
    />
  );
};

export default Image;