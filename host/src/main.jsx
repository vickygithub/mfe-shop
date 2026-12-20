import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./Home";
import RemoteSlot from "./RemoteSlot";

const productLoad = () => import("products/ProductList"); 
const cartLoad = () => import("cart/Cart");

const router = createBrowserRouter([
    {
        path: '/',
        element: <App />,
        children: [
            {
                index: true,
                element: <Home />
            },
            {
                path: '/products',
                element: <RemoteSlot name="Products" load={productLoad} loadingText="Loading products…" />
            },
            { path: "cart", element: <RemoteSlot name="Cart" load={cartLoad} loadingText="Loading cart…" /> },
            { path: "*", element: <p>Page not found</p> },

        ]
    }
])

createRoot(document.getElementById("root")).render(<RouterProvider router={router} />);
