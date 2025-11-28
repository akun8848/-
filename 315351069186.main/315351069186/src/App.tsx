import { Routes, Route } from "react-router-dom";
import Home from "@/pages/Home";
import LoginPage from "@/pages/LoginPage";
import AdminPage from "@/pages/AdminPage";
import QueryPage from "@/pages/QueryPage";
import QRCodePage from "@/pages/QRCodePage";
import { useState } from "react";
import { AuthContext } from '@/contexts/authContext';
import ProtectedRoute from "@/components/ProtectedRoute";

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const logout = () => {
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider
      value={{ isAuthenticated, setIsAuthenticated, logout }}
    >
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/admin" element={
          <ProtectedRoute>
            <AdminPage />
          </ProtectedRoute>
        } />
        <Route path="/query" element={<QueryPage />} />
        <Route path="/qr-code" element={<QRCodePage />} />
      </Routes>
    </AuthContext.Provider>
  );
}
