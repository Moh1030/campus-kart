import { Routes, Route } from "react-router-dom";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Home from "./pages/Home";
import SearchResults from "./pages/SearchResults";
import ProductDetail from "./pages/ProductDetail";
import MyAccount from "./pages/MyAccount";

/**
 * App — Root component with Navbar, Footer, and page routes.
 * Routes match the 4 Stitch desktop screens.
 */
export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/search" element={<SearchResults />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="/account" element={<MyAccount />} />
      </Routes>
      <Footer />
    </>
  );
}
