import React, { createContext, useContext, useState } from "react";
import api from "../api/axiosConfig";

const ProductContext = createContext();

export const useProducts = () => useContext(ProductContext);

export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState([]);

  const handleStatusChange = (productId, newStatus) => {
    api.put(`/admin/updateStatus/${productId}?status=${newStatus}`)
      .then(() => {
        setProducts(prev =>
          prev.map(product =>
            product.productId === productId
              ? { ...product, status: newStatus }
              : product
          )
        );
      })
      .catch(err => console.error("Status update failed:", err));
  };

  return (
    <ProductContext.Provider value={{ products, setProducts, handleStatusChange }}>
      {children}
    </ProductContext.Provider>
  );
};

