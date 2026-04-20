import { Routes, Route, Link } from "react-router-dom";
import Home from "./Home";
import CourseDashboard from "./CourseDashboard";
import ProductInventory from "./ProductInventory";

function App() {
  return (
    <div>
      <nav className="navbar navbar-dark bg-dark px-4">
        <Link to="/" className="navbar-brand">
          FSD Assignment 06
        </Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/courses" element={<CourseDashboard />} />
        <Route path="/products" element={<ProductInventory />} />
      </Routes>
    </div>
  );
}

export default App;
