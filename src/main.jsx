import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { RouterProvider, createBrowserRouter } from "react-router-dom";
import HomePage from "./pages/home.jsx";
import { Category } from "./pages/category.jsx";
import { CartPage } from "./pages/cart.jsx";
import ProductDetail from "./pages/productDetail.jsx";
import CartProvider from "./cart/cartProvider.jsx";
import SearchPage from "./components/nav/searchPage.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: "category/:cat/:sub?",
        element: <Category />,
      },
      {
        path: "/cart",
        element: <CartPage />,
      },
      {
        path: "product/:id",
        element: <ProductDetail />,
      },
      {
        path: "search",
        element: <SearchPage />,
      },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <CartProvider>
      <RouterProvider router={router} />
    </CartProvider>
  </StrictMode>
);
