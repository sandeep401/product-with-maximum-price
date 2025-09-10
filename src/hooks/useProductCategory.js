import { useEffect, useState } from "react";

export const useProductCategory = () => {
  const [categories, setCategories] = useState([]);
  const [categoryInput, setCategoryInput] = useState("");
  const [error, setError] = useState("");
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(false);

  // Step 1: Fetch categories on mount
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await fetch("https://dummyjson.com/products/category-list");
        const data = await res.json();
        setCategories(data);
      } catch (err) {
        setError("Failed to fetch categories", err);
      }
    };
    fetchCategories();
  }, []);

  // Step 2 + 3: Handle category validation and fetching
  const handleSubmit = async () => {
    setError("");
    setProduct(null);

    if (!categories.includes(categoryInput.toLowerCase())) {
      setError("Invalid category. Please try again.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(
        `https://dummyjson.com/products/category/${categoryInput}`
      );
      const data = await res.json();

      if (data.products.length === 0) {
        setError("No products found in this category.");
        return;
      }

      // Step 4: Find product with maximum price
      const maxProduct = data.products.reduce((max, item) =>
        item.price > max.price ? item : max
      );
      setProduct(maxProduct);
    } catch (err) {
      setError("Something went wrong.",err);
    } finally {
      setLoading(false);
    }
  };

  return {
    categories,
    categoryInput,
    setCategoryInput,
    handleSubmit,
    product,
    loading,
    error,
  };
};
