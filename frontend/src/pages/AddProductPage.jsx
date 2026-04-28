import React from 'react';
import { useNavigate } from "react-router-dom";
import { createProduct } from "../api/productApi";
import ProductForm from "../components/ProductForm";

function AddProductPage() {
  const navigate = useNavigate();

  const handleSubmit = async (productData) => {
    try {
      await createProduct(productData);
      navigate("/");
    } catch (error) {
      console.error("Failed to create product", error);
      alert("Failed to create product. Please try again.");
    }
  };

  return <ProductForm onSubmit={handleSubmit} submitText="Add Product" />;
}

export default AddProductPage;