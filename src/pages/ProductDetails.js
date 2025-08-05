import React from 'react';
import { useParams } from 'react-router-dom';
import products from '../data/products';

function ProductDetails() {
  const { id } = useParams();
  const product = products.find(p => p.id === id);

  if (!product) {
    return <h2 style={styles.notFound}>Product not found!</h2>;
  }

  const { name, image, price, description } = product;

  return (
    <section style={styles.container}>
      <article style={styles.card}>
        <figure>
          <img src={image} alt={name} style={styles.image} />
        </figure>
        <div style={styles.info}>
          <h1 style={styles.title}>{name}</h1>
          <p style={styles.price}><strong>Price:</strong> {price}</p>
          <p style={styles.description}>{description}</p>
        </div>
      </article>
    </section>
  );
}

const styles = {
  container: {
    padding: '40px',
    display: 'flex',
    justifyContent: 'center'
  },
  card: {
    maxWidth: '600px',
    width: '100%',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
    borderRadius: '10px',
    overflow: 'hidden',
    display: 'flex',
    flexDirection: 'column',
    backgroundColor: '#fff'
  },
  image: {
    width: '100%',
    height: 'auto',
    objectFit: 'cover'
  },
  info: {
    padding: '20px'
  },
  title: {
    marginBottom: '10px',
    fontSize: '24px'
  },
  price: {
    color: '#1a73e8',
    fontWeight: '500',
    marginBottom: '10px'
  },
  description: {
    color: '#444'
  },
  notFound: {
    textAlign: 'center',
    marginTop: '100px',
    fontSize: '24px'
  }
};

export default ProductDetails;


