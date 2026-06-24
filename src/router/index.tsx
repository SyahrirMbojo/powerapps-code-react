import { Route, Routes } from "react-router-dom";
import MainLayout from "../pages/layout/main-layout";
import HomePage from "../pages/home";
import AboutPage from "../pages/about";
import OrderPage from "../pages/order";

export default function Router() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/orders" element={<OrderPage />} />
      </Route>
      <Route
        path="*"
        element={
          <div>
            <h2>404 Page Not Found</h2>
          </div>
        }
      />
    </Routes>
  );
}
