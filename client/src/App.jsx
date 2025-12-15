import React from "react";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import AboutPage from "./pages/AboutPage";
import Cart from "./pages/Cart";
import ContactPage from "./pages/ContactPage";
import Menu from "./pages/Menu";
import SignUp from "./components/SignUp";
import Footer from "./pages/Footer";
import PrivateRoute from "./components/PrivateRoute";
import VerifyPaymentPage from "./pages/VerifyPaymentPage";
import CheckOutPage from "./pages/CheckOutPage";
import MyOrderPage from "./pages/MyOrderPage";
import Navber from "./components/Navber";
import UserMessages from "./pages/UserMessages";

const App = () => {
  return (
    <div>
      <Navber />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<AboutPage />} />
        <Route
          path="/cart"
          element={
            <PrivateRoute>
              <Cart />
            </PrivateRoute>
          }
        />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/login" element={<Menu />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/myorder/verify" element={<VerifyPaymentPage />} />
        <Route
          path="/message"
          element={
            <PrivateRoute>
              <UserMessages />
            </PrivateRoute>
          }
        />

        <Route path="/checkout" element={<CheckOutPage />} />

        <Route
          path="/checkout"
          element={
            <PrivateRoute>
              <CheckOutPage />
            </PrivateRoute>
          }
        />

        <Route
          path="/myorder"
          element={
            <PrivateRoute>
              <MyOrderPage />
            </PrivateRoute>
          }
        />
      </Routes>
      <Footer />
    </div>
  );
};

export default App;
