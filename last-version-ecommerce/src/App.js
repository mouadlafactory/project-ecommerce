import React from "react";
import Home from "./pages/home.jsx";
import ProductDetails from "./pages/product-details.jsx";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";

function App() {
  return (
    <Router>
      <Routes>
        <Route
          path="/"
          element={
            <div className="min-h-screen bg-stone-50 flex flex-col items-center justify-center gap-5">
              <Home />
            </div>
          }
        />
        <Route path="/products/:productId" element={<ProductDetails />} />
      </Routes>
    </Router>
  );
}

export default App;
