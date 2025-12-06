import React, { useEffect, useState } from "react";
import Navber from "../components/Navber";
import { Link } from "react-router-dom";
import {
  FiArrowLeft,
  FiCheckCircle,
  FiClock,
  FiMapPin,
  FiTruck,
  FiUser,
} from "react-icons/fi";
import axios from "axios";

const MyOrderPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const token = localStorage.getItem("authToken");

  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    const fetchOrders = async () => {
      setLoading(true); // ✅ FIXED
      try {
        const response = await axios.get("http://localhost:8000/api/orders", {
          params: { email: user?.email },
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const formattedOrders = (
          Array.isArray(response.data) ? response.data : []
        ).map((order) => ({
          ...order,
          items:
            order.items?.map((entry) => ({
              _id: entry._id,
              item: {
                ...entry.item,
                imageUrl: entry.item?.imageUrl || "", // ✅ PREVENT undefined
              },
              quantity: entry.quantity,
            })) || [],
          createdAt: new Date(order.createdAt).toLocaleString("en-IN", {
            year: "numeric",
            month: "long",
            day: "numeric",
            hour: "2-digit",
            minute: "2-digit",
          }),
          paymentStatus: order.paymentStatus?.toLowerCase() || "pending",
        }));

        setOrders(formattedOrders);
        setError(null);
      } catch (err) {
        console.error("Error fetching orders:", err);
        setError(
          err.response?.data?.message ||
            "Failed to load orders.. Please try again later"
        );
      } finally {
        setLoading(false);
      }
    };

    if (user?.email) fetchOrders();
  }, [user?.email, token]);

  const statusStyles = {
    processing: {
      color: "text-amber-400",
      bg: "bg-amber-900/20",
      icon: <FiClock className="text-lg" />,
      label: "Processing",
    },
    outForDelivery: {
      color: "text-blue-400",
      bg: "bg-blue-900/20",
      icon: <FiTruck className="text-lg" />,
      label: "Out for Delivery",
    },
    delivered: {
      color: "text-green-400",
      bg: "bg-green-900/20",
      icon: <FiCheckCircle className="text-lg" />,
      label: "Delivered",
    },
    pending: {
      color: "text-yellow-400",
      bg: "bg-yellow-900/20",
      icon: <FiClock className="text-lg" />,
      label: "Payment Pending",
    },
    succeeded: {
      color: "text-green-400",
      bg: "bg-green-900/20",
      icon: <FiCheckCircle className="text-lg" />,
      label: "Completed",
    },
  };

  // ❌ previously used "class" → causes React error
  // ✅ FIXED to "className"
  const getPaymnetMathodDetails = (method) => {
    switch (method?.toLowerCase()) {
      case "cod":
        return {
          label: "COD",
          className: "bg-yellow-600/30 text-yellow-300 border-yellow-500/50",
        };
      case "card":
        return {
          label: "Credit/Debit Card",
          className: "bg-blue-600/30 text-blue-300 border-blue-500/50",
        };
      case "upi":
        return {
          label: "UPI Payment",
          className: "bg-purple-600/30 text-purple-300 border-purple-500/50",
        };
      default:
        return {
          label: "Online",
          className: "bg-green-600/30 text-green-400 border-green-500/50",
        };
    }
  };

  // 🔄 Loading UI

  // ❌ Error message UI
  if (error)
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#1a120b] via-[#2e1e14] to-[#3e2b1d] flex items-center justify-center text-xl gap-4">
        <p>{error}</p>
        <button
          onClick={() => window.location.reload()}
          className="flex items-center gap-2 text-amber-400 hover:text-amber-300"
        >
          <FiArrowLeft className="text-lg" />
          <span>Try Again</span>
        </button>
      </div>
    );

  return (
    <>
      <Navber />
      <div className="min-h-screen bg-gradient-to-br from-[#1a120b] via-[#2a1e14] to-[#3e2b1d] py-12 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex justify-between items-center mb-8">
            <Link
              to="/"
              className="flex items-center gap-2 text-amber-400 hover:text-amber-300"
            >
              <FiArrowLeft className="text-xl" />
              <span className="font-bold">Back to Home</span>
            </Link>

            <div className="flex items-center gap-4">
              <span className="text-amber-400/70 text-sm">{user?.email}</span>
            </div>
          </div>

          <div className="bg-[#4b3b3b]/80 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border-2 border-amber-500/20 ">
            <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-amber-300 to-amber-500 bg-clip-text text-transparent text-center">
              Order History
            </h2>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-[#3a2b2b]/50">
                  <tr>
                    <th className="p-4 text-left text-amber-400">Order ID</th>
                    <th className="p-4 text-left text-amber-400">Customer</th>
                    <th className="p-4 text-left text-amber-400">Address</th>
                    <th className="p-4 text-left text-amber-400">Items</th>
                    <th className="p-4 text-left text-amber-400">
                      Total Items
                    </th>
                    <th className="p-4 text-left text-amber-400">Price</th>
                    <th className="p-4 text-left text-amber-400">Payment</th>
                    <th className="p-4 text-left text-amber-400">Status</th>
                  </tr>
                </thead>

                <tbody>
                  {orders.map((order) => {
                    const totalItems = order.items.reduce(
                      (sum, item) => sum + item.quantity,
                      0
                    );
                    const totalPrice =
                      order.total ??
                      order.items.reduce(
                        (sum, item) => sum + item.price * item.quantity,
                        0
                      );

                    const paymentMethod = getPaymnetMathodDetails(
                      order.paymentMethod
                    );
                    const status =
                      statusStyles[order.status] || statusStyles.processing;

                    const paymentStatus =
                      statusStyles[order.paymentStatus] || statusStyles.pending;

                    return (
                      <tr
                        key={order._id}
                        className="border-b border-amber-500/20 hover:bg-[#3a2b2b]/30 transition-colors group"
                      >
                        <td className="p-4 text-amber-100 font-mono text-sm">
                          #{order._id?.slice(8)}
                        </td>

                        <td className="p-4">
                          <div className="flex items-center gap-2">
                            <FiUser className="text-amber-400" />
                            <div>
                              <p className="text-amber-100">
                                {order.firstName}
                                {order.lastName}
                              </p>
                              <p className="text-sm text-amber-400/60">
                                {order.phone}
                              </p>
                            </div>
                          </div>
                        </td>

                        <td className="p-4">
                          <div className="flex items-center gap-2">
                            <FiMapPin className="text-amber-400" />
                            <div className="text-amber-100/80 text-sm max-w-[200px]">
                              {order.address}, {order.city} - {order.zipCode}
                            </div>
                          </div>
                        </td>

                        <td className="p-4">
                          <div className="space-y-2">
                            {order.items.map((item, index) => (
                              <div
                                key={`${order._id}-${index}`}
                                className="flex items-center gap-3 p-2 bg-[#3a2b2b]/50 rounded-lg"
                              >
                                <img
                                  src={`http://localhost:8000/${item.item.imageUrl}`}
                                  alt={item.item.name}
                                  className="w-10 h-10 object-cover rounded-lg"
                                />
                              </div>
                            ))}
                          </div>
                        </td>

                        <td className="p-4 text-center text-amber-100/80">
                          {totalItems}
                        </td>

                        <td className="p-4 text-amber-100/80">
                          ${totalPrice.toFixed(2)}
                        </td>

                        <td className="p-4">
                          <div className="flex flex-col gap-1">
                            <span
                              className={`px-3 py-1 rounded-full text-xs font-semibold text-center ${paymentMethod.className}`}
                            >
                              {paymentMethod.label}
                            </span>
                            <span
                              className={`px-3 py-1 rounded-full text-xs font-semibold flex items-center justify-center gap-1 ${paymentStatus.bg} ${paymentStatus.color}`}
                            >
                              {paymentStatus.icon}
                              {paymentStatus.label}
                            </span>
                          </div>
                        </td>

                        <td className="p-4">
                          <div
                            className={`flex items-center justify-center gap-2 px-3 py-1 rounded-full text-xs font-semibold ${status.bg} ${status.color}`}
                          >
                            {status.icon}
                            <span>{status.label}</span>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default MyOrderPage;
