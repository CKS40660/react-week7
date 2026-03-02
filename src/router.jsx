import { createHashRouter } from "react-router";
import FrontendLayout from "./layout/FrontendLayout";
import Home from "./views/front/Home";
import Products from "./views/front/Products";
import SingleProduct from "./views/front/SingleProduct";
import Cart from "./views/front/Cart";
import NotFound from "./views/front/NotFound";
import Checkout from "./views/front/Checkout";
import Login from "./views/admin/Login";
import Product from "./views/admin/ProductAdmin";
import AdminLayout from "./layout/AdminLayout";
import AdminOrder from "./views/admin/AdminOrder";
import AdminApp from "./views/admin/AdminApp";
import ProtectedRoute from "./components/ProtectedRoute";

export const router = createHashRouter([
  {
    path: "/",
    element: <FrontendLayout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "product",
        element: <Products />,
      },
      {
        path: "product/:id",
        element: <SingleProduct />,
      },
      {
        path: "cart",
        element: <Cart />,
        children: [
          {
            path: "checkout",
            element: <Checkout />,
          },
        ],
      },
    ],
  },
  {
    path: "login",
    element: <Login />,
  },
  {
    path: "admin",
    element: (
      <ProtectedRoute>
        <AdminLayout />
      </ProtectedRoute>
    ),
    children: [
      {
        path: "product",
        element: <AdminApp />,
      },
      {
        path: "order",
        element: <AdminOrder />,
      },
    ],
  },
  { path: "*", element: <NotFound /> },
]);
