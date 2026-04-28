import React from 'react';
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getProductById, updateProduct } from "../api/productApi";
import ProductForm from "../components/ProductForm";

function EditProductPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [initialValues, setInitialValues] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const { data } = await getProductById(id);
        setInitialValues(data);
      } catch (error) {
        console.error("Failed to fetch product", error);
        navigate("/");
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id, navigate]);

  const handleSubmit = async (productData) => {
    try {
      await updateProduct(id, productData);
      navigate("/");
    } catch (error) {
      console.error("Failed to update product", error);
      alert("Failed to update product. Please try again.");
    }
  };

  if (loading) return <p>Loading...</p>;
  if (!initialValues) return <p>Product not found</p>;

  return <ProductForm initialValues={initialValues} onSubmit={handleSubmit} submitText="Update Product" />;
}

export default EditProductPage;