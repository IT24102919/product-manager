import React from 'react';
import { useState } from "react";

function ProductForm({ initialValues, onSubmit, submitText }) {
  const [formData, setFormData] = useState(
    initialValues || {
      name: "",
      brand: "",
      price: "",
      stock: "",
      description: "",
      warrentyPeriod: "",
      rating: "",
    }
  );

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      ...formData,
      price: Number(formData.price),
      stock: Number(formData.stock),
      warrentyPeriod: Number(formData.warrentyPeriod),
      rating: Number(formData.rating),
    });
  };

  return (
    <form className="form-card" onSubmit={handleSubmit}>
      <h2>{submitText}</h2>

      <label>Product Name</label>
      <input
      name="name"
      value={formData.name}
      onChange={handleChange}
      required
      />

      <label>Brand</label>
      <input
      name="brand"
      value={formData.brand}
      onChange={handleChange}
      required
      />

      <label>Price ($)</label>
      <input
        type="number"
        name="price"
        value={formData.price}
        onChange={handleChange}
        required
      />

      <label>Stock Quantity</label>
      <input
        type="number"
        name="stock"
        value={formData.stock}
        onChange={handleChange}
        required
      />

      <label>Description</label>
      <textarea
        name="description"
        rows="4"
        value={formData.description}
        onChange={handleChange}
        required
      />

      <label>Warrenty Period (months)</label>
      <input
        name="warretyPeriod"
        type="number"
        value={formData.warrentyPeriod}
        onChange={handleChange}
        required
      />

      <label>Rating: (1-5)</label>
      <input
        type="number"
        name="rating"
        min="1"
        max="5"
        value={formData.rating}
        onChange={handleChange}
        required
      />

      <button className="btn btn-primary" type="submit">
        {submitText}
      </button>
    </form>
  );
}

export default ProductForm;