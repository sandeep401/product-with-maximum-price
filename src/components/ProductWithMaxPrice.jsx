import React from "react";

import { useProductCategory } from "../hooks/useProductCategory";

export default function App() {
  const {
    categoryInput,
    setCategoryInput,
    handleSubmit,
    product,
    loading,
    error,
  } = useProductCategory();

  return (
    <div className="container">
      <h1>🛍 Product Finder</h1>

      <div className="input-box">
        <input
          type="text"
          placeholder="Enter category (e.g., furniture)"
          value={categoryInput}
          onChange={(e) => setCategoryInput(e.target.value)}
        />
        <button onClick={handleSubmit}>Submit</button>
      </div>

      {loading && <p className="loading">Loading...</p>}
      {error && <p className="error">{error}</p>}

        {product && (
            <div className="product-details">
                <h2>Product with Maximum Price</h2>
                <p>Name: {product.title}</p>
                <p>Price: ${product.price}</p>  
                <img src={product.images[0]} alt={product.title} style={{height:"200px", width:"200px"}}/>
                <p>Description: {product.description}</p>
                <p>Category: {product.category}</p>
                <p>Brand: {product.brand}</p>
                <p>Rating: {product.rating}</p>
                <p>Stock: {product.stock}</p>  
            </div>
        )}
    </div>
  );
}
