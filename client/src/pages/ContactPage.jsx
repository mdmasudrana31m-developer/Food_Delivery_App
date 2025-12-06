import React, { useState } from "react";
import Navber from "../components/Navber";
import toast, { Toaster } from "react-hot-toast";
import {
  FiArrowRight,
  FiGlobe,
  FiMail,
  FiMapPin,
  FiMessageSquare,
  FiPhone,
} from "react-icons/fi";
import { contactFormFields } from "../assets/assets/dummydata";

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    dish: "",
    query: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
  };

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  return (
    <>
      <Navber />

      <div className="min-h-screen bg-gradient-to-r from-orange-900 to-gray-900 animate-gradient-x py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <Toaster
          position="top-center"
          reverseOrder={false}
          toastOptions={{ duration: 4000 }}
        />

        <div className="absolute top-20 left-10 w-24 h-24 bg-orange-500/20 rounded-full animate-float" />
        <div
          className="absolute bottom-40 right-20 w-16 h-16
         bg-green-500/20 rounded-full animate-float-delayed"
        />
        <div className="max-w-7xl mx-auto relative z-10">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-center mb-8 animate-fade-in-down">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-amber-400 to-orange-300">
              Connect With Us
            </span>
          </h1>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="relative bg-white/5 backdrop-blur-lg rounded-2xl p-6 shadow-2xl transform transition-all duration-300 hover:scale-[1.02] animate-card-float border-1-4 border-amber-500 hover:border-amber-400">
                <div className="absolute inset-0 bg-gradient-to-r from-amber-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl" />
                <div className="flex items-center mb-4 relative z-10">
                  <div className="p-3 bg-gradient-to-br from-amber-500/30 to-amber-700/30 rounded-xl">
                    <FiMapPin className="text-lime-400 text-2xl animate-pulse" />
                  </div>
                  <h3 className="ml-4 text-amber-100 text-xl font-semibold ">
                    Our Headquater
                  </h3>
                </div>

                <div className="pl-12 relative font-light z-10">
                  <p className="text-amber-100 font-light text-lg">Kulna</p>
                </div>
              </div>

              <div className="relative bg-white/5 backdrop-blur-lg rounded-2xl p-6 shadow-2xl transform transition-all duration-300 hover:scale-[1.02] animate-card-float border-1-4 border-amber-500 hover:border-green-400">
                <div className="absolute inset-0 bg-gradient-to-r from-green-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl" />
                <div className="flex items-center mb-4 relative z-10">
                  <div className="p-3 bg-gradient-to-br from-green-500/30 to-green-700/30 rounded-xl">
                    <FiPhone className="text-green-400 text-2xl animate-ping" />
                  </div>
                  <h3 className="ml-4 text-amber-100 text-xl font-semibold ">
                    Contact Number
                  </h3>
                </div>

                <div className="pl-12 relative font-light z-10">
                  <p className="text-amber-100 font-light text-lg flex items-center">
                    <FiGlobe className="text-green-400 text-xl mr-2" />
                    99939393939339
                  </p>
                </div>
              </div>

              <div className="relative bg-white/5 backdrop-blur-lg rounded-2xl p-6 shadow-2xl transform transition-all duration-300 hover:scale-[1.02] animate-card-float border-1-4 border-orange-500 hover:border-orange-400">
                <div className="absolute inset-0 bg-gradient-to-r from-amber-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl" />
                <div className="flex items-center mb-4 relative z-10">
                  <div className="p-3 bg-gradient-to-br from-amber-500/30 to-amber-700/30 rounded-xl">
                    <FiMail className="text-orange-400 text-2xl animate-pulse" />
                  </div>
                  <h3 className="ml-4 text-amber-100 text-xl font-semibold ">
                    Email Address
                  </h3>
                </div>

                <div className="pl-12 relative font-light z-10">
                  <p className="text-amber-100 font-light text-lg">
                    masud@gmail.com
                  </p>
                </div>
              </div>
            </div>

            {/* Contact form */}

            <div className="relative bg-white/5  md:px-20 sm:px-20   lg:px-20  backdrop-blur-lg rounded-2xl p-6 shadow-2xl animate-slide-in-right border-2 border-amber-500/30 hover:border-amber-500/50 transform-border duration-300">
              <div className="absolute -top-4 -right-4 w-12 h-12 bg-amber-500/30 rounded-full animate-ping-slow" />

              <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                {contactFormFields.map(
                  ({ label, name, type, placeholder, pattern, Icon }) => (
                    <div key={name}>
                      <label className="block text-amber-100 text-sm font-medium mb-2">
                        {label}
                      </label>

                      <div className="relative">
                        <div className="absolute left-3 top-1/2 transform -translate-y-1/2 ">
                          <Icon className="text-amber-500 text-xl animate-pulse" />
                        </div>
                        <input
                          type={type}
                          name={name}
                          value={formData[name]}
                          onChange={handleChange}
                          className="w-full py-2 pl-10 pr-2 bg-white/10 border-2 border-amber-500/30 rounded-xl text-amber-50 focus:ring-2 focus:ring-amber-500 focus:border-transparent placeholder-amber-200/50"
                          placeholder={placeholder}
                          pattern={pattern}
                          required
                        />
                      </div>
                    </div>
                  )
                )}

                <div>
                  <label className="block text-amber-100 text-sm font-medium mb-2">
                    Your Query
                  </label>
                  <div className="relative">
                    <div className="absolute left-3 top-4">
                      <FiMessageSquare className="text-amber-500 text-xl animate-pulse" />
                    </div>

                    <textarea
                      rows="4"
                      name="query"
                      value={formData.query}
                      onChange={handleChange}
                      className="w-full py-2 pl-10 pr-2 bg-white/10 border-2 border-amber-500/30 rounded-xl text-amber-50 focus:ring-2 focus:ring-amber-500 focus:border-transparent placeholder-amber-200/50"
                      placeholder="Type your message here..."
                      required></textarea>
                  </div>
                </div>

                <button className="w-full py-3 px-6 rounded-xl bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 text-white font-semibold hover:scale-[1.02] shadow-lg hover:shadow-amber-500/20 flex items-center justify-center space-x-2 group">
                  <span>Submit Query</span>
                  <FiArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ContactPage;
