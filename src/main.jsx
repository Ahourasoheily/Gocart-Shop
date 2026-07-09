import { createRoot } from "react-dom/client";
import "./index.css";

import Home from "./page/Home.jsx";
import Shop from "./page/Shop.jsx";
import ProductDetail from "./page/ProductDetail.jsx";

import { createBrowserRouter, RouterProvider } from "react-router-dom";
import CartProvider from "./context/CartContext";
import Cart from "./page/cart.jsx";

import Myor from "./page/Myor.jsx";
const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/shop",
    element: <Shop />,
  },
  {
    path: "/product/:id",
    element: <ProductDetail />,
  },
  {
    path: "/cart",
    element: <Cart />,
  },
  {
    path: "Myor",
    element: <Myor />,
  },
]);

createRoot(document.getElementById("root")).render(
  <CartProvider>
    <RouterProvider router={router} />
  </CartProvider>,
);
