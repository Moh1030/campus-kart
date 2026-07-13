import { Routes, Route } from "react-router-dom";
import Navbar from "./components/navbar/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import CreateListing from "./pages/CreateListing";
import Profile from "./pages/Profile";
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
        <Route path="/create-listing" element={<CreateListing />} />
        <Route path="/listing/:id" element={<ListingDetail />} />
        <Route path="/my-listings" element={<MyListings />} />
        <Route path="/edit-item/:id" element={<EditItem />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
    </>
  );
}
