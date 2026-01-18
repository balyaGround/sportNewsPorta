import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/admin/Login";
import Dashboard from "./pages/admin/Dashboard";
import NewsForm from "./pages/admin/NewsForm";
import ProtectedRoute from "./routes/ProtectedRoutes";

import Home from "./pages/Home";
import NewsDetail from "./pages/NewsDetail";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* PUBLIK */}
        <Route path="/" element={<Home />} />
        <Route path="/berita/:id" element={<NewsDetail />} />

        {/* ADMIN */}
        <Route path="/admin/login" element={<Login />} />
        <Route
          path="/admin"
          element={<ProtectedRoute><Dashboard /></ProtectedRoute>}
        />
        <Route
          path="/admin/new"
          element={<ProtectedRoute><NewsForm /></ProtectedRoute>}
        />

        {/* fallback */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
}
