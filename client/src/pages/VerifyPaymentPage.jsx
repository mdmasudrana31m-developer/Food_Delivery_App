import React, { useContext, useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import CartContext from "../CartContext/CartContext";

const VerifyPaymentPage = () => {
  const { clearCart } = useContext(CartContext);
  const { search } = useLocation();
  const navigate = useNavigate();
  const [statusMsg, setStatusMsg] = useState("Verifying Payment...");
  const [error, setError] = useState(null);

  const token = localStorage.getItem("authToken");

  useEffect(() => {
    const authHeaders = token ? { Authorization: `Bearer ${token}` } : {};

    const params = new URLSearchParams(search);
    const paymentStatus = params.get("payment_status");
    const sessionId = params.get("session_id");

    if (paymentStatus === "success" && sessionId) {
      axios
        .post(
          "http://localhost:8000/api/orders/confirm",
          { sessionId },
          { headers: authHeaders }
        )
        .then(() => {
          clearCart();
          navigate("/myorder", { replace: true });
        })
        .catch((err) => {
          console.error("Payment confirmation error", err);
          setError("Payment confirmation failed. Please contact support.");
          clearCart();
        });
    } else if (paymentStatus === "cancel") {
      setStatusMsg("Payment was cancelled. Redirecting to checkout...");
      setTimeout(() => navigate("/checkout", { replace: true }), 3000);
    } else {
      setStatusMsg("Invalid payment status.");
      return;
    }
  }, [search, clearCart, navigate, token]);
  return (
    <div className="min-h-screen flex items-center justify-center text-white">
      <p>{error || statusMsg}</p>
    </div>
  );
};

export default VerifyPaymentPage;
