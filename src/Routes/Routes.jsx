import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { Toaster } from "react-hot-toast";
import AdminLayout from "../Pages/Layout/Components/AdminLayout";
import AddItem from "../Pages/Admin/Components/AddItem";
import ListItems from "../Pages/Admin/Components/ListItems";
import Orders from "../Pages/Admin/Components/Orders";
import CustomerLayout from "../Pages/Layout/Components/CustomerLayout";
import Home from "../Pages/Customer/Components/Home";
import ProtectedRoutes from "./ProtectedRoutes";
import CartPage from "../Pages/Customer/Components/CartPage";
import Checkout from "../Pages/Customer/Components/Checkout";
import OrderSuccess from "../Pages/Customer/Components/OrderSuccess";
import OrderCancelled from "../Pages/Customer/Components/OrderCancelled";
import OrderCustomer from "../Pages/Customer/Components/OrderCustomer";

const AppRoutes = () => {
  return (
    <Router>
      {/* Default route */}
      <Routes>
        <Route path="/" element={<Navigate to="/customer/home" replace />} />

        {/* Delivery routes */}
        <Route
          path="/customer"
          element={<ProtectedRoutes requiredRole="customer" />}
        >
          <Route element={<CustomerLayout />}>
            <Route index element={<Navigate to="home" replace />} />
            <Route path="home" element={<Home />} />
            <Route path="cart" element={<CartPage />} />
            <Route path="checkout" element={<Checkout />} />
            <Route path="order-success" element={<OrderSuccess />} />
            <Route path="order-cancelled" element={<OrderCancelled />} />
            <Route path="customer-orders" element={<OrderCustomer />} />
          </Route>
        </Route>

        {/* Public routes for payment redirects */}
        <Route path="/order-success" element={<OrderSuccess />} />
        <Route path="/order-cancelled" element={<OrderCancelled />} />

        {/* Protected employer routes */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Navigate to="add-item" replace />} />
          <Route path="add-item" element={<AddItem />} />
          <Route path="list-items" element={<ListItems />} />
          <Route path="orders" element={<Orders />} />
        </Route>

        {/* Catch-all redirects to admin */}
        {/* <Route path="*" element={<Navigate to="/admin" replace />} /> */}
      </Routes>

      <Toaster position="top-center" />
    </Router>
  );
};

export default AppRoutes;
