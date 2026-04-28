import React from 'react';
import { Link } from "react-router-dom";

function ProductCard({ product, onDelete }) {
  return (
    <div className="card">
      <h3>{product.name}</h3>
      <p><strong>Brand:</strong> {product.brand}</p>
      <p><strong>Price:</strong> ${product.price}</p>
      <p><strong>Stock:</strong> {product.stock} units</p>
      <p>{product.description}</p>
      <p><strong>warrenty:</strong> {product.warrentyPeriod} months</p>
      <p><strong>Rating: </strong> {product.rating}</p>

      <div className="card-actions">
        <Link className="btn btn-secondary" to={`/edit-product/${product._id}`}>
          Edit
        </Link>
        <button className="btn btn-danger" onClick={() => onDelete(product._id)}>
          Delete
        </button>
        
      </div>
    </div>
  );
}

export default ProductCard;