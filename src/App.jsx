import { useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Sidebar from "./layouts/Sidebar";
import Header from "./layouts/Header";

import Dashboard from "./pages/Dashboard";
import Orders from "./pages/Orders";
import Customers from "./pages/Customers";
import Products from "./pages/Products";
import ProductDetail from "./pages/ProductDetail";
import Notes from "./pages/Notes";
import NotFound from "./pages/NotFound";

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-latar text-teks">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="flex-1 flex flex-col min-w-0">
        <Header onOpenSidebar={() => setSidebarOpen(true)} />

        <main className="flex-1 px-4 pb-8 pt-2 sm:px-6 lg:px-8">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/customers" element={<Customers />} />
            <Route path="/products" element={<Products />} />
            <Route path="/products/:id" element={<ProductDetail />} />
            <Route path="/notes" element={<Notes />} />
            <Route path="/note" element={<Navigate to="/notes" replace />} />
            <Route
              path="*"
              element={
                <NotFound
                  code="404"
                  message="Halaman yang Anda cari tidak ditemukan di sistem Sedap."
                />
              }
            />
          </Routes>
        </main>
      </div>
    </div>
  );
}
