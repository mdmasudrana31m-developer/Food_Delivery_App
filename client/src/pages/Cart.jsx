import React, { useContext } from "react";
import Navber from "../components/Navber";
import CartContext from "../CartContext/CartContext";
import { Link } from "react-router-dom";
import { FaMinus, FaPlus, FaTimes, FaTrash } from "react-icons/fa";
import { TbCurrencyTaka } from "react-icons/tb";

const Cart = () => {
  const { cartItems, removeFromCart, updateQuantity, totalAmout } =
    useContext(CartContext);

  const buildImageUrl = (path) => {
    if (!path) return "";
    if (path.startsWith("http")) return path;
    return `http://localhost:8000/${path.replace(/^\/+/, "")}`;
  };

  return (
    <>
      <Navber />
      <div className="min-h-screen overflow-x-hidden py-16 px-4 sm:px-6 lg:px-8 bg-linear-to-br from-[#1a120b] via-[#2a1221] to-[#3e2b1d]">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-center mb-12 animate-fade-in-down">
            <span className="block text-5xl sm:text-6xl   md:text-7xl mb-2 bg-linear-to-r from-amber-200 to-amber-400 bg-clip-text text-transparent">
              Your Cart
            </span>
          </h1>

          {cartItems.length === 0 ? (
            <div className="text-center animate-fade-in">
              <p className="text-amber-100/80 text-xl mb-4">
                Your cart is empty
              </p>
              <Link
                to="/menu"
                className="hover-amber-800/50 transition-all duration-300 text-amber-100 inline-flex  gap-2 hover:gap-3 uppercase items-center bg-amber-900/40 px-6 py-2 rounded-full text-sm"
              >
                Browser All Items
              </Link>
            </div>
          ) : (
            <>
              <div className=" grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {cartItems.map(({ _id, item, quantity }) => (
                  <div
                    key={_id}
                    className="group bg-amber-900/20 p-4 rounded-2xl border-4 border-dashed border-amber-500 backdrop-blur-sm flex flex-col items-center gap-4 transition-all hover:border-solid hover:shadow-xl hover:shadow-amber-900/10 transform hover:-translate-y-1 animate-fade-in duration-300 "
                  >
                    <div className="w-24 h-24 shrink-0 cursor-pointer relative overflow-hidden rounded-lg transition-transform duration-300">
                      <img
                        src={buildImageUrl(item.imageUrl)}
                        alt={item.name}
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <div className="w-full text-center">
                      <h3 className="text-xl text-amber-100">{item.name}</h3>
                      <p className="text-amber-100/80 mt-1 flex items-center justify-center">
                        <TbCurrencyTaka size={18} />
                        {Number(item.price).toFixed(2)}
                      </p>
                    </div>
                    <div className="flex items-center  gap-3 ">
                      <button
                        onClick={() =>
                          updateQuantity(_id, Math.max(1, quantity - 1))
                        }
                        className="w-8 h-8  rounded-full bg-amber-900/40 flex items-center justify-center transition-all duration-200 active:scale-95"
                      >
                        <FaMinus className="w-8 text-center text-amber-100 " />
                      </button>
                      <span className=" duration-200 text-amber-100 ">
                        {quantity}
                      </span>
                      <button
                        onClick={() =>
                          updateQuantity(_id, Math.max(1, quantity + 1))
                        }
                        className="w-8  h-8 rounded-full bg-amber-900/40 flex items-center justify-center transition-all duration-200 active:scale-95"
                      >
                        <FaPlus className="w-8 text-center text-amber-100 " />
                      </button>
                    </div>
                    <div className="flex items-center justify-between w-full">
                      <button
                        onClick={() => removeFromCart(_id)}
                        className="bg-amber-900/40 px-3 py-1 rounded-full text-xs uppercase transition-all duration-300 hover:bg-amber-800/50 flex items-center gap-2 active:scale-95"
                      >
                        <FaTrash className="w-4 h-4 text-amber-100" />
                        <span className="text-amber-100">Remove</span>
                      </button>

                      <p className="text-sm text-amber-300 flex items-center">
                        <TbCurrencyTaka size={18} />
                        {Number(item.price * quantity).toFixed(2)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-12 pt-8 border-t border-r-amber-800/30 animate-fade-in-up">
                <div className="flex flex-col  sm:flex-row justify-between items-center gap-8">
                  <Link
                    to="/menu"
                    className="bg-amber-900/40 px-8 py-2 rounded-full uppercase tracking-wider hover:bg-amber-800/50 transition-all duration-300 text-amber-100 inline-flex items-center gap-2 hover:gap-3 active:scale-95"
                  >
                    Continue Shopping
                  </Link>

                  <div className="flex  items-center gap-8 justify-center">
                    <h2 className="text-3xl flex items-center justify-center text-amber-100">
                      Total: <TbCurrencyTaka size={32} />{" "}
                      {Number(totalAmout).toFixed(2)}
                    </h2>

                    <Link
                      to="/checkout"
                      className="bg-amber-900/40 px-8 py-2 rounded-full uppercase tracking-wider hover:bg-amber-800/50 transition-all duration-300 text-amber-100 flex items-center gap-2 hover:gap-3 active:scale-95 cursor-pointer"
                    >
                      Checkout now
                    </Link>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
};

export default Cart;
