
import { createContext, useContext, useEffect, useState } from "react";
import api from "../api/axiosConfig";

const CartContext = createContext();
export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);

  //  ADD TO CART
  const addToCart = (product) => {
    const user = JSON.parse(localStorage.getItem("user"));

    if (!user?.id) {
      alert("Please login first");
      return Promise.reject("No user");
    }

    const cartPayload = {
      userId: user.id,
      productId: product.productId,
      quantity: 1
    };

    console.log("PAYLOAD:", cartPayload);

    return api.post("/cart/add", cartPayload)
      .then(res => {
        console.log("ADDED:", res.data);
        const user = JSON.parse(localStorage.getItem("user"));
        console.log("USER 👉", user);

        //  UI update
        setCart(prev => [...prev, res.data]);

        return res.data;
      })
      .catch(err => {
        console.error("ERROR:", err.response?.data);
        throw err;
      });
  };

  //  FETCH CART
  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (!user?.id) return;

    api.get(`/cart/user/${user.id}`)
      .then(res => {
        setCart(res.data);
      })
      .catch(err => console.error("Fetch failed:", err));
  }, []);
  //  REMOVE ITEM
  const removeFromCart = (cartId) => {
    if (!cartId) return;

    api.delete(`/cart/remove/${cartId}`)
      .then(() => {
        setCart(prev => prev.filter(item => item.id !== cartId));
      })
      .catch(err => console.error("Remove failed:", err));
  };

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart }}>
      {children}
    </CartContext.Provider>
  );
};
