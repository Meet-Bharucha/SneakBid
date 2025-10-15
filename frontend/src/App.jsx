import { Routes, Route } from "react-router-dom"
import React from "react"
import Navbar from "./components/Navbar"
import Home from "./pages/Home"
import Login from "./pages/Login"
import Register from "./pages/Register"
import CreateListing from "./pages/CreateListing"
import AuctionDetail from "./pages/AuctionDetail"
import Dashboard from "./pages/Dashboard"
import AdminPanel from "./pages/AdminPanel"
import CreateAuction from "./pages/CreateAuction"
import Auctions from "./pages/Auctions"
import ProtectedRoute from "./components/ProtectedRoute"
import { AuthProvider } from "./context/AuthContext"

export default function App() {
  return (
    <AuthProvider>
      <div className="min-h-screen">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/auctions" element={<Auctions />} />
          <Route path="/auction/:id" element={<AuctionDetail />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route
            path="/list"
            element={
              <ProtectedRoute roles={["seller", "admin"]}>
                <CreateListing />
              </ProtectedRoute>
            }
          />

          <Route
            path="/create-auction"
            element={
              <ProtectedRoute roles={["seller", "admin"]}>
                <CreateAuction />
              </ProtectedRoute>
            }
          />

          <Route
            path="/dashboard"
            element={
              <ProtectedRoute roles={["buyer", "seller", "admin"]}>
                <Dashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin"
            element={
              <ProtectedRoute roles={["admin"]}>
                <AdminPanel />
              </ProtectedRoute>
            }
          />
        </Routes>
      </div>
    </AuthProvider>
  );
}
