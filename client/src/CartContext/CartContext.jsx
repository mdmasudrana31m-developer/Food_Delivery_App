import React, {
  createContext,
  useCallback,
  useEffect,
  useReducer,
} from "react";
import axios from "axios";

const CartContext = createContext();

const cartReducer = (state, action) => {
  switch (action.type) {
    case "HYDRATE_CART":
      return action.payload;
    case "ADD_ITEM": {
      const { _id, item, quantity } = action.payload;
      const exists = state.find((ci) => ci._id === _id);

      if (exists) {
        return state.map((ci) =>
          ci._id === _id ? { ...ci, quantity: ci.quantity + quantity } : ci
        );
      }

      return [...state, { _id, item, quantity }];
    }
    case "UPDATE_ITEM": {
      const { _id, quantity } = action.payload;
      return state.map((ci) => (ci._id === _id ? { ...ci, quantity } : ci));
    }
    case "REMOVE_ITEM": {
      return state.filter((ci) => ci._id !== action.payload);
    }
    case "CLEAR_CART":
      return [];
    default:
      return state;
  }
};

// initialize cart from localStorage
const initializer = () => {
  try {
    return JSON.parse(localStorage.getItem("cart") || "[]");
  } catch (error) {
    return [];
  }
};

export const CartProvider = ({ children }) => {
  const [cartItems, dispatch] = useReducer(cartReducer, [], initializer);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    const token = localStorage.getItem("token");

    // If there's no token in storage, skip calling the protected API
    if (!token) return;

    const headers = { Authorization: `Bearer ${token}` };

    axios
      .get("http://localhost:8000/api/cart", {
        withCredentials: true,
        headers,
      })
      .then((res) => dispatch({ type: "HYDRATE_CART", payload: res.data }))
      .catch((err) => {
        const status = err.response?.status;
        if (status === 401 || status === 403) {
          // not authorized — clear any local cart and stop
          dispatch({ type: "CLEAR_CART" });
        } else {
          console.error(err);
        }
      });
  }, []);
  // Calculator total cost and total items

  // dispatch wraperd with usecalback for performance

  const addToCart = useCallback(async (item, qty) => {
    // If user is not authenticated, keep cart in localStorage only
    const token = localStorage.getItem("token");
    const itemId = item._id || item.id;
    console.log("Adding to cart:", {
      itemId,
      itemName: item.name,
      qty,
      token: !!token,
    });

    if (!token) {
      dispatch({
        type: "ADD_ITEM",
        payload: { _id: itemId, item, quantity: qty },
      });
      console.log("Added to local cart (no token)");
      return;
    }

    try {
      const res = await axios.post(
        "http://localhost:8000/api/cart",
        { itemId, quantity: qty },
        { withCredentials: true, headers: { Authorization: `Bearer ${token}` } }
      );
      console.log("Server response:", res.data);
      dispatch({ type: "ADD_ITEM", payload: res.data });
    } catch (err) {
      const status = err.response?.status;
      const message = err.response?.data?.message;
      console.error("Failed to add to cart", err.response?.data || err);

      // If token is invalid/expired, clear it and fallback to local cart
      if (
        status === 401 ||
        status === 403 ||
        message === "Invalid Token" ||
        message === "Token expired"
      ) {
        localStorage.removeItem("token");
        dispatch({
          type: "ADD_ITEM",
          payload: { _id: itemId, item, quantity: qty },
        });
        console.log("Token invalid, fallback to local cart");
        return;
      }

      // Other errors: log and return (avoid throwing to prevent uncaught promise)
      console.log("Other error, fallback to local cart");
      dispatch({
        type: "ADD_ITEM",
        payload: { _id: itemId, item, quantity: qty },
      });
      return;
    }
  }, []);

  const removeFromCart = useCallback(async (_id) => {
    const token = localStorage.getItem("token");
    if (!token) {
      dispatch({ type: "REMOVE_ITEM", payload: _id });
      return;
    }

    try {
      await axios.delete(`http://localhost:8000/api/cart/${_id}`, {
        withCredentials: true,
        headers: { Authorization: `Bearer ${token}` },
      });
      dispatch({ type: "REMOVE_ITEM", payload: _id });
    } catch (err) {
      const status = err.response?.status;
      const message = err.response?.data?.message;
      console.error("Failed to remove from cart", err.response?.data || err);

      if (
        status === 401 ||
        status === 403 ||
        message === "Invalid Token" ||
        message === "Token expired"
      ) {
        localStorage.removeItem("token");
        dispatch({ type: "REMOVE_ITEM", payload: _id });
        return;
      }

      return;
    }
  }, []);

  const updateQuantity = useCallback(async (_id, qty) => {
    const token = localStorage.getItem("token");
    if (!token) {
      dispatch({ type: "UPDATE_ITEM", payload: { _id, quantity: qty } });
      return;
    }

    try {
      const res = await axios.put(
        `http://localhost:8000/api/cart/${_id}`,
        { quantity: qty },
        { withCredentials: true, headers: { Authorization: `Bearer ${token}` } }
      );
      dispatch({ type: "UPDATE_ITEM", payload: res.data });
    } catch (err) {
      const status = err.response?.status;
      const message = err.response?.data?.message;
      console.error("Failed to update cart item", err.response?.data || err);

      if (
        status === 401 ||
        status === 403 ||
        message === "Invalid Token" ||
        message === "Token expired"
      ) {
        localStorage.removeItem("token");
        dispatch({ type: "UPDATE_ITEM", payload: { _id, quantity: qty } });
        return;
      }

      return;
    }
  }, []);

  const clearCart = useCallback(async () => {
    try {
      const token = localStorage.getItem("token");
      await axios.post(
        "http://localhost:8000/api/cart/clear",
        {},
        {
          withCredentials: true,
          headers: { Authorization: `Bearer ${token}` },
        }
      );
    } catch (err) {
      console.error("Failed to clear cart", err.response?.data || err);
    } finally {
      dispatch({ type: "CLEAR_CART" });
    }
  }, []);

  const totalItems = cartItems.reduce((sum, ci) => sum + ci.quantity, 0);
  const totalAmout = cartItems.reduce((sum, ci) => {
    const price = ci?.item?.price ?? 0;
    const qty = ci?.quantity ?? 0;
    return sum + price * qty;
  }, 0);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        totalAmout,
        totalItems,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export default CartContext;
