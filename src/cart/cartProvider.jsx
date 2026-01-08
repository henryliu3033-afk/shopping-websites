import { createContext, useContext, useEffect, useReducer } from "react";
import { cartReducer } from "./cartReducer";

const CartContext = createContext();

const initialState = {
  items: JSON.parse(localStorage.getItem("cart.items")) || [],
};

function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  useEffect(() => {
    localStorage.setItem("cart.items", JSON.stringify(state.items));
  }, [state.items]);

  const addToCart = (product) => {
    dispatch({ type: "ADD_ITEM", payload: product });
  };

  const removeFromCart = (id) => {
    dispatch({ type: "REMOVE_ITEM", payload: id });
  };
  const incQty = (id) => dispatch({ type: "INC_QTY", payload: id });

  const decQty = (id) => dispatch({ type: "DEC_QTY", payload: id });
  const clearCart = () => dispatch({ type: "CLEAR_CART" });
  return (
    <CartContext.Provider
      value={{
        items: state.items,
        addToCart,
        removeFromCart,
        incQty,
        decQty,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}

export default CartProvider;
