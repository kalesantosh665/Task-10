// src/components/ProductCard.js

import React from 'react';
import { Link } from 'react-router-dom';
import './ProductCard.css'; // optional for styling

const ProductCard = ({ product }) => {
  const { id, name, image, price } = product;

  return (
    <div className="product-card" style={styles.card}>
      <img src={image} alt={name} style={styles.image} />
      <h3 style={styles.title}>{name}</h3>
      <p style={styles.price}>₹{price.toLocaleString()}</p>
      <Link to={`/product/${id}`} style={styles.link}>View Details</Link>
    </div>
  );
};

const styles = {
  card: {
    marginBottom: '20px',
    padding: '16px',
    borderRadius: '8px',
    backgroundColor: '#fff',
    boxShadow: '0 2px 6px rgba(0,0,0,0.1)',
    textAlign: 'center',
  },
  image: {
    width: '100%',
    height: 'auto',
    marginBottom: '10px',
    objectFit: 'cover',
  },
  title: {
    fontSize: '18px',
    marginBottom: '8px',
  },
  price: {
    fontWeight: '500',
    color: '#1a73e8',
    marginBottom: '10px',
  },
  link: {
    textDecoration: 'none',
    color: '#fff',
    backgroundColor: '#1a73e8',
    padding: '8px 12px',
    borderRadius: '5px',
    display: 'inline-block',
    transition: 'background-color 0.2s ease-in-out',
  }
};

export default ProductCard;

