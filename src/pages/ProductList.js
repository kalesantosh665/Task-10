import React from 'react';
import { Link } from 'react-router-dom';
import products from '../data/products';

function ProductList() {
  return (
    <section style={styles.container}>
      <h1 style={styles.heading}>Products</h1>
      <div style={styles.grid}>
        {products.map(({ id, name, image, price }) => (
          <div key={id} style={styles.card}>
            <img src={image} alt={name} style={styles.image} />
            <h3 style={styles.title}>{name}</h3>
            <p style={styles.price}>₹{price.toLocaleString()}</p>
            <Link to={`/product/${id}`} style={styles.link}>View Details</Link>
          </div>
        ))}
      </div>
    </section>
  );
}

const styles = {
  container: {
    padding: '40px',
    maxWidth: '1200px',
    margin: '0 auto'
  },
  heading: {
    fontSize: '2rem',
    marginBottom: '30px'
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '20px'
  },
  card: {
    backgroundColor: '#fff',
    padding: '20px',
    borderRadius: '10px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
    textAlign: 'center'
  },
  image: {
    width: '100%',
    height: 'auto',
    marginBottom: '15px',
    objectFit: 'cover'
  },
  title: {
    fontSize: '18px',
    margin: '10px 0'
  },
  price: {
    fontWeight: '500',
    color: '#1a73e8',
    marginBottom: '10px'
  },
  link: {
    textDecoration: 'none',
    color: '#fff',
    backgroundColor: '#1a73e8',
    padding: '10px 15px',
    borderRadius: '5px',
    display: 'inline-block',
    transition: 'background-color 0.2s ease-in-out'
  }
};

export default ProductList;


