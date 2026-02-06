import { BrowserRouter, Routes, Route } from "react-router-dom";

// Public
import Home from "../pages/Home";
import NewsDetail from "../pages/NewsDetail";
// Admin
import AdminLogin from "../pages/admin/Login";
import AdminDashboard from "../pages/admin/Dashboard";
import ProtectedRoute from "./ProtectedRoutes";
import NewsList from "../pages/admin/NewsList";
import NewsForm from "../pages/admin/NewsForm";
import CategoryPage from "../pages/CategoryPage";
export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        {/* ===== PUBLIC ===== */}
        <Route path="/" element={<Home />} />
        <Route path="/category/:slug" element={<CategoryPage />} />
        <Route path="/news/:slug" element={<NewsDetail />} />
        {/* ===== ADMIN LOGIN (PUBLIC) ===== */}
        <Route path="/admin/login" element={<AdminLogin />} />

        {/* ===== ADMIN (PROTECTED) ===== */}
        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/news"
          element={
            <ProtectedRoute>
              <NewsList />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/news/create"
          element={
            <ProtectedRoute>
              <NewsForm />
            </ProtectedRoute>
          }
        />

        {/* tes */}

        <Route
          path="/admin/news/edit/:id"
          element={
            <ProtectedRoute>
              <NewsForm />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}
