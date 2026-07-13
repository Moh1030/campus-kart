import { Outlet } from "react-router-dom";
import Navbar from "../components/navbar/Navbar";
import Footer from "../components/layout/Footer";

export default function MainLayout() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <main className="min-h-[calc(100vh-128px)]">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}
