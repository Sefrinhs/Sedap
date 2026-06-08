import { Routes, Route } from "react-router-dom";
import Sidebar from "./layouts/Sidebar";
import Header from "./layouts/Header";

import Dashboard from "./pages/Dashboard";
import Orders from "./pages/Orders";
import Customers from "./pages/Customers";
import Products from "./pages/Products";
import ProductDetail from "./pages/ProductDetail";
import NotFound from "./pages/NotFound";
import Note from "./pages/Notes";

function App() {
  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />
      <div className="flex-1 p-4">
        <Header />

        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/customers" element={<Customers />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/:id" element={<ProductDetail />} />
          <Route path="/note" element={<Note />} />
          {/* <Route path="/customers/:id" element={<CustomerDetail />} /> */}

          <Route path="/error-400" element={
              <NotFound code="400" message="Bad Request" />
            } />
            <Route path="/error-401" element={
              <NotFound code="401" message="Unauthorized" />
            } />
            <Route path="/error-403" element={
              <NotFound code="403" message="Forbidden" />
            } />

            {/* DEFAULT 404 */}
            <Route path="*" element={
              <NotFound code="404" message="Page Not Found" />
            } />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;