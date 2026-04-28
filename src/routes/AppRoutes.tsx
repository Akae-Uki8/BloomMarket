import { Navigate, Route, Routes } from "react-router-dom";
import AboutPage from "../pages/about/AboutPage";
import CatalogPage from "../pages/catalog/CatalogPage";
import CartPage from "../pages/cart/CartPage";
import FlowerDetailsPage from "../pages/flower-details/FlowerDetailsPage";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<CatalogPage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/cart" element={<CartPage />} />
      <Route path="/flowers/:id" element={<FlowerDetailsPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
