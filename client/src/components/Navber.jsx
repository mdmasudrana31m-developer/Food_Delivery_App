import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import { io as ioClient } from "socket.io-client";
import { GiForkKnifeSpoon } from "react-icons/gi";
import { GiChefToque } from "react-icons/gi";
import { LuMessageSquareMore } from "react-icons/lu";
import {
  FiBook,
  FiHome,
  FiKey,
  FiLogOut,
  FiPackage,
  FiPhone,
  FiShoppingCart,
  FiStar,
} from "react-icons/fi";

import { NavLink, useLocation, useNavigate } from "react-router-dom";
import CartContext from "../CartContext/CartContext";
import Login from "./Login";

const Navber = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showLoginModel, setShowLoginModel] = useState(false);

  const navigate = useNavigate();

  const location = useLocation();

  const [isAuthenticated, setIsAuthenticated] = useState(
    Boolean(localStorage.getItem("loginData"))
  );

  const [msgCount, setMsgCount] = useState(0);

  useEffect(() => {
    setShowLoginModel(location.pathname === "/login");
    setIsAuthenticated(Boolean(localStorage.getItem("loginData")));
  }, [location.pathname]);

  useEffect(() => {
    let mounted = true;
    const fetchCount = async () => {
      if (!localStorage.getItem("token")) return;
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get(
          "http://localhost:8000/api/messages/count",
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        if (!mounted) return;
        setMsgCount(res.data?.count || 0);
      } catch (err) {
        // ignore silently; user may be unauthenticated
      }
    };

    fetchCount();
    const id = setInterval(fetchCount, 10000);
    return () => {
      mounted = false;
      clearInterval(id);
    };
  }, [isAuthenticated]);

  // Real-time socket connection for user: listen for messageReplied and messagesMarkedRead
  useEffect(() => {
    if (!localStorage.getItem("token")) return;
    const socket = ioClient("http://localhost:8000");
    const user = JSON.parse(localStorage.getItem("user") || "null");
    if (user?.id) socket.emit("register", { userId: user.id });

    socket.on("messageReplied", (msg) => {
      setMsgCount((c) => c + 1);
    });

    socket.on("messagesMarkedRead", () => {
      setMsgCount(0);
    });

    return () => {
      socket.disconnect();
    };
  }, []);

  // Listen for manual messagesRead events (dispatched when user marks replies read)
  useEffect(() => {
    const handler = () => setMsgCount(0);
    window.addEventListener("messagesRead", handler);
    return () => window.removeEventListener("messagesRead", handler);
  }, []);

  const renderDesktopAuthButton = () => {
    return isAuthenticated ? (
      <button
        onClick={handleLogout}
        className="px-3 flex items-center justify-center gap-2 lg:px-4 py-1.5 lg:py-3 bg-gradient-to-r  from-amber-300 to-amber-700 text-[#2D180E] rounded-2xl font-bold hover:shadow-lg hover:shadow-amber-600/40 transition-all transform shadow-amber-900/20 text-xs md:text-sm lg:text-sm"
      >
        <FiLogOut className="text-base md:text-lg lg:text-lg" />
        <span className="text-shadow">Logout</span>
      </button>
    ) : (
      <button
        onClick={() => navigate("/login")}
        className="px-3 flex items-center justify-center gap-2  lg:px-4 py-1.5 lg:py-3  bg-gradient-to-r  from-amber-300 to-amber-700 text-[#2D180E] rounded-2xl font-bold hover:shadow-lg hover:shadow-amber-600/40 transition-all transform shadow-amber-900/20 text-sm"
      >
        <FiKey className="text-base md:text-lg lg:text-lg" />
        <span className="text-shadow">Login</span>
      </button>
    );
  };

  const renderMobileAuthButton = () => {
    return isAuthenticated ? (
      <button
        onClick={handleLogout}
        className="w-full px-4  py-3 bg-gradient-to-br from-amber-300 to-amber-700  text-[#2D1b0e] rounded-xl font-semibold flex items-center justify-center space-x-2 text-sm"
      >
        <FiLogOut />
        <span>logout</span>
      </button>
    ) : (
      <button
        onClick={() => {
          navigate("/login");
          setIsOpen(false);
        }}
        className="w-full  px-4 py-3 bg-gradient-to-br from-amber-300 to-amber-700  text-[#2D1b0e] rounded-xl font-semibold flex items-center justify-center space-x-2 text-sm"
      >
        <FiKey className="text-base lg:text-lg" />
        <span className="text-shadow">login</span>
      </button>
    );
  };
  const handleLogout = () => {
    // Clear auth artifacts and redirect to home
    try {
      localStorage.removeItem("loginData");
      localStorage.removeItem("token");
      localStorage.removeItem("user");
    } catch (e) {
      // ignore
    }
    setIsAuthenticated(false);
    navigate("/");
  };

  const navLinks = [
    { name: "Home", to: "/", icon: <FiHome /> },
    { name: "Menu", to: "/menu", icon: <FiBook /> },
    { name: "Contact", to: "/contact", icon: <FiPhone /> },
    { name: "About", to: "/about", icon: <FiStar /> },
    ...(isAuthenticated
      ? [{ name: "My Orders", to: "/myorder", icon: <FiPackage /> }]
      : []),
  ];

  const { totalItems } = useContext(CartContext);

  const onLoginSuccess = () => {
    localStorage.setItem("loginData", JSON.stringify({ loggedIn: true }));
    setIsAuthenticated(true);
    navigate("/");
  };

  return (
    <nav className="bg-[#2D1B0E] border-b-8 border-amber-900/30 shadow-amber-900/30 sticky top-0 z-50 shadow-[0_25px_50px_-12px] font-vibes group/nav overflow-x-hidden">
      <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-full max-w-7xl px-4">
        <div className="h-[7px] bg-gradient-to-r from-transparent via-amber-500/50 to-transparent shadow-[0_0_20px shadow-amber-500/30]">
          <div className="flex justify-between px-6">
            <GiForkKnifeSpoon
              className="text-amber-500/40 -ml-2 rotate-45"
              size={32}
            />

            <GiForkKnifeSpoon
              className="text-amber-500/40  -mr-1 rotate-45"
              size={32}
            />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 relative">
        <div className=" flex justify-between items-center h-16 md:h-20 lg:h-24">
          <div className="flex items-center space-x-2 group relative md:-translate-x-4 lg:-translate-x-6 ml-0 md:ml-2">
            <div className="absolute -inset-4 bg-amber-500/10 rounded-full blur-xl opacity-0 group-hover/nav:opacity-100 transition-opacity duration-300" />

            <GiChefToque className="text-3xl md:text-4xl lg:text-5xl text-amber-500 transition-all group-hover:rotate-12 group-hover:text-amber-400 hover:drop-shadow-[0_0_15px] hover:drop-shadow-500/50" />
            <div className="flex flex-col relative ml-2 max-w-[140px] md:max-w-[161px] lg:max-w-none">
              <NavLink
                to="/"
                className="text-2xl md:text-xl lg:text-4xl bg-gradient-to-r from-amber-400 to-amber-600 bg-clip-text text-transparent font-monsieur tracking-wider drop-shadow-[0_2px-2px] drop-shadow-black -translate-x-2 truncate md:truncate-none"
              >
                Foodie-Frenzy
              </NavLink>

              <div className="h-[3px] bg-gradient-to-r from-amber-600/30 via-amber-400/50 to-amber-600/30 mt-1 ml-1 shadow-[0_2px_5px] shadow-amber-500/20" />
            </div>
          </div>

          <div className="hidden md:flex items-center space-x-2 md:space-x-1 lg:space-x-4 flex-1 justify-end">
            {navLinks.map((links) => (
              <NavLink
                key={links.name}
                to={links.to}
                className={({ isActive }) =>
                  `group px-3 md:px-3 lg:px-4 py-2 md:py-2 lg:py-2 text-sm md:text-[15px] lg:text-base relative transitio-all duration-300 flex items-center hover:bg-amber-900/20 rounded-3xl border-2 ${isActive ? "border-amber-600/50 bg-amber-900/20 shadow-[inset_0_0_15px] shadow-amber-500/20" : "border-amber-900/50"} shadow-md shadow-amber-900/20`
                }
              >
                <span className="text-sm md:text-[15px] lg:text-base text-amber-500  group-hover:text-amber-300 transitio-all">
                  {links.icon}
                </span>

                <span className="ml-3 text-amber-100 group-hover:text-amber-300 relative">
                  {links.name}
                  <span className="absolute -bottom-1 left-0 w-0 h-[2.7px] bg-amber-400 transition-all group-hover:w-full" />
                </span>
              </NavLink>
            ))}

            {isAuthenticated && (
              <div className="flex items-center  ">
                <NavLink
                  to="/message"
                  className="p-2  text-amber-100 rounded-xl transition-all relative border-2 border-amber-900/30 hover:border-amber-600/50 group hover:bg-amber-900/20 "
                >
                  <LuMessageSquareMore className="text-base md:text-lg lg:text-2xl" />
                  {msgCount > 0 && (
                    <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                      {msgCount}
                    </span>
                  )}
                </NavLink>
              </div>
            )}

            <div className="flex items-center space-x-2 md:space-x-3 lg:space-x-4 ml-3 md:ml-3  mr-2 md:mr-3 ">
              <NavLink
                to="/cart"
                className="p-2 md:p-2.0 lg:p-3 text-amber-100 rounded-xl transition-all relative border-2 border-amber-900/30 hover:border-amber-600/50 group hover:bg-amber-900/20 "
              >
                <FiShoppingCart className="text-base md:text-lg lg:text-lg" />

                {totalItems > 0 && (
                  <span className="absolute -top-2 -right-2 bg-amber-600 text-amber-100 text-xs w-5 h-5 rounded-full flex items-center justify-center">
                    {totalItems}
                  </span>
                )}
              </NavLink>

              {renderDesktopAuthButton()}
            </div>
          </div>
          {/* Mobile menu */}
          <div className="md:hidden flex items-center mr-2">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-amber-900/30 hover:border-amber-600/50 relative shadow-md shadow-amber-900/20 hover:text-amber-300 focus:outline-none transition-all p-2 rounded-xl  "
            >
              <div className="space-y-2 relative">
                <span
                  className={`block w-6 h-[2.1px] bg-current transition-all ${isOpen ? "rotate-45 translate-y-[7px]" : ""}`}
                />
                <span
                  className={`block w-6 h-[2.1px] bg-current ${isOpen ? "opacity-0" : ""}`}
                />
                <span
                  className={`block w-6 h-[2.1px] bg-current transition-all ${isOpen ? "-rotate-45 -translate-y-[7px]" : ""}`}
                />
              </div>
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md-hidden bg-[#2D1B0E] border-t-4 border-amber-900/40 relative shadow-lg shadow-amber-900/30 w-full">
          <div className="px-4 py-4 space-y-2">
            {navLinks.map((link) => (
              <NavLink
                onClick={() => setIsOpen(false)}
                to={link.to}
                key={link.name}
                className={({ isActive }) =>
                  `block px-4 py-3 text-sm rounded-xl transition-all items-center  ${isActive ? "bg-amber-600/30 text-amber-400" : "text-amber-100 hover:bg-amber-600/20 "} border-2 ${isActive ? "border-amber-600/50" : "border-amber-900/30"}`
                }
              >
                <span className="mr-3 text-amber-500 flex items-center">
                  {link.icon}
                </span>

                {link.name}
              </NavLink>
            ))}

            <div className="pt-4 border-t-2 border-amber-900/30 space-y-2 ">
              <NavLink
                to="/cart"
                className="w-full px-4 py-3 text-center text-amber-100 rounded-xl border-2 border-amber-900/30 hover:border-amber-600/50 items-center justify-center space-x-2 text-sm"
              >
                <FiShoppingCart className="text-lg" />
                {totalItems > 0 && (
                  <span className="top-2 right-2 bg-amber-600 text-amber-100 text-xs w-5 h-5 rounded-full flex items-center justify-center">
                    {totalItems}
                  </span>
                )}
              </NavLink>

              {isAuthenticated && (
                <div className="pt-4 border-t-2 border-amber-900/30 space-y-2 ">
                  <NavLink
                    to="/message"
                    className="w-full px-4 py-3 text-center text-amber-100 rounded-xl border-2 border-amber-900/30 hover:border-amber-600/50 items-center justify-center space-x-2 text-sm"
                  >
                    <LuMessageSquareMore className="text-lg" />
                  </NavLink>
                </div>
              )}
              {renderMobileAuthButton()}
            </div>
          </div>
        </div>
      )}

      {showLoginModel && (
        <div className="fixed inset-0 bg-amber-700 flex items-center justify-center z-50 p-4">
          <div className="bg-gradient-to-br from-[#2D1B0E] to-[#4a372a] rounded-xl p-6 w-full max-w-[480px] relative border-4 border-amber-700/30 shadow-[0_0_30px] shadow-amber-500/30">
            <button
              onClick={() => navigate("/")}
              className="absolute top-2 right-2 text-amber-500 hover:text-amber-300 text-2xl"
            >
              &times;
            </button>
            <h2 className="text-2xl font-bold bg-gradient-to-r from-amber-400 to-amber-600 bg-clip-text text-transparent mb-4 text-center">
              Foodie-Frenzy
            </h2>
            <Login
              onLoginSuccess={onLoginSuccess}
              onClose={() => navigate("/")}
            />
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navber;
