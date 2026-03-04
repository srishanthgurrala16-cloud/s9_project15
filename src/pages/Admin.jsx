import React, { useEffect, useState } from 'react';
import { fetchProducts } from '../api';

export default function Admin() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchProducts()
      .then((data) => setProducts(data))
      .catch(() => setError('Failed to load products'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="container">Loading...</div>;
  if (error) return <div className="container text-danger">{error}</div>;

  return (
    <div className="container">
      <h2 className="mb-4">Product List</h2>

      {/* grid of cards */}
      <div className="row">
        {products.map((p) => (
          <div key={p.id} className="col-md-4 mb-4">
            <div className="card h-100">
              <img
                src={p.image}
                className="card-img-top"
                alt={p.title}
                style={{ objectFit: 'contain', height: '200px' }}
              />
              <div className="card-body d-flex flex-column">
                <h5 className="card-title">{p.title}</h5>
                <p className="card-text mt-auto fw-bold">${p.price}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
