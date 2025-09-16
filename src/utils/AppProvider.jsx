import React, { useState } from "react";
import { YourContext } from "./AppContext";

const AppProvider = ({ children }) => {
  const [cart, setCart] = useState([]);

  // const updateCart = (product) => {
  //   setCart((previousValue) => [...previousValue, product]);
  // };

  const updateCart = (product) => {
    setCart((previousValue) => {
      const existingItemIndex = previousValue.findIndex(
        (item) => item.id === product.id
      );

      if (existingItemIndex !== -1) {
        const updatedCart = [...previousValue];
        updatedCart[existingItemIndex] = {
          ...updatedCart[existingItemIndex],
          quantity: updatedCart[existingItemIndex].quantity + product.quantity,
        };
        return updatedCart;
      }

      return [...previousValue, product];
    });
  };

  return (
    <YourContext.Provider value={{ cart, updateCart }}>
      {children}
    </YourContext.Provider>
  );
};

export default AppProvider;
