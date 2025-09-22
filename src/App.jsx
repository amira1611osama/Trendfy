// App.jsx
import { Routes, Route } from "react-router-dom";
import "animate.css";
import "./App.css";
import Nav from "./Nav";
import Footer from "./Footer";
import Hero from "./Home/Hero";
import Popular from "./Home/Popular";
import Section3 from "./Home/Section3-about";
import Products from "./Products";
import About from "./About";
import Contact from "./Contact";
import Cart from "./Cart";
import Checkout from "./Checkout";
import Login from "./Login";
import Signup from "./Signup";
import Success from "./Success";
import ProtectedRoute from "./ProtectedRoute";

function App() {
  return (
    <div className="open-sans-main">
      <Nav />
      <Routes>
        {/* Home */}
        <Route
          path="/"
          element={
            <>
              <Hero />
              <Popular />
              <Section3 />
            </>
          }
        />

        {/* Static Pages */}
        <Route path="/products" element={<Products />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/cart" element={<Cart />} />

        {/* Protected Checkout */}
        <Route
          path="/checkout"
          element={
            <ProtectedRoute>
              <Checkout />
            </ProtectedRoute>
          }
        />

        {/* Auth Pages */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/success" element={<Success />} />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;
