import React from "react";
import Navber from "./components/Navber";
import { Route, Routes } from "react-router-dom";
import AddItems from "./components/AddItems";
import List from "./components/List";
import Order from "./components/Order";

const App = () => {
  return (
    <div>
      <Navber />
      <Routes>
        <Route path="/" element={<AddItems />} />
        <Route path="/list" element={<List />} />
        <Route path="/orders" element={<Order />} />
      </Routes>
    </div>
  );
};

export default App;
