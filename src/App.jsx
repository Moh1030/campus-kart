import { Routes, Route } from "react-router-dom";
import Navbar from "./components/layout/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import PostItem from "./pages/CreateListing";
import ListingDetail from "./pages/ListingDetails";
import MyListings from "./pages/MyListings";
import EditItem from "./pages/EditListing";

export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/post-item" element={<PostItem />} />
        <Route path="/listing/:id" element={<ListingDetail />} />
        <Route path="/my-listings" element={<MyListings />} />
        <Route path="/edit-item/:id" element={<EditItem />} />
      </Routes>
    </>
  );
}
