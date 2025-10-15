// "use client"

// import { useContext } from "react"
// import { Link, NavLink } from "react-router-dom"
// import { motion } from "framer-motion"
// import React from "react"
// import { AuthContext } from "../context/AuthContext"

// const NavItem = ({ to, children }) => (
//   <NavLink
//     to={to}
//     className={({ isActive }) =>
//       `px-3 py-2 rounded-xl transition-colors ${isActive ? "bg-primary text-black" : "hover:bg-card"}`
//     }
//   >
//     {children}
//   </NavLink>
// )

// export default function Navbar() {
//   const { user, logout } = useContext(AuthContext)
//   return (
//     <header className="sticky top-0 z-40 backdrop-blur border-b border-white/10">
//       <div className="max-w-6xl mx-auto flex items-center justify-between p-4">
//         <Link to="/" className="flex items-center gap-2">
//           <motion.div
//             initial={{ rotate: -8, scale: 0.9 }}
//             animate={{ rotate: 0, scale: 1 }}
//             transition={{ type: "spring", stiffness: 200, damping: 15 }}
//             className="w-9 h-9 rounded-xl bg-primary"
//           />
//           <span className="font-semibold tracking-wide">SneakerBid</span>
//         </Link>
//         <nav className="flex items-center gap-2">
//           <NavItem to="/auctions">Auctions</NavItem>
//           {user?.role?.name === "seller" && <NavItem to="/list">Sell</NavItem>}
//           {user && <NavItem to="/dashboard">Dashboard</NavItem>}
//           {user?.role?.name === "admin" && <NavItem to="/admin">Admin</NavItem>}
//           {!user ? (
//             <>
//               <NavItem to="/login">Login</NavItem>
//               <NavItem to="/register">Register</NavItem>
//             </>
//           ) : (
//             <button className="px-3 py-2 rounded-xl hover:bg-card" onClick={logout}>
//               Logout
//             </button>
//           )}
//         </nav>
//       </div>
//     </header>
//   )
// }

"use client";

import { useContext, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { motion } from "framer-motion";
import React from "react";
import { AuthContext } from "../context/AuthContext";
import { Menu, X } from "lucide-react";

const NavItem = ({ to, children, onClick }) => (
  <NavLink
    to={to}
    onClick={onClick}
    className={({ isActive }) =>
      `px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
        isActive
          ? "bg-primary text-white shadow-md"
          : "text-gray-700 hover:text-primary hover:bg-gray-100"
      }`
    }
  >
    {children}
  </NavLink>
);

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-md">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-3">
        {/* Brand */}
        <Link to="/" className="flex items-center gap-3">
          <motion.div
            initial={{ rotate: -12, scale: 0.9 }}
            animate={{ rotate: 0, scale: 1 }}
            transition={{ type: "spring", stiffness: 250, damping: 15 }}
            className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center text-white font-bold"
          >
            SB
          </motion.div>
          <span className="text-xl font-semibold tracking-wide text-gray-800">
            SneakBid
          </span>
        </Link>

        {/* Desktop Menu */}
        <nav className="hidden md:flex items-center gap-2">
          <NavItem to="/">Home</NavItem>
          <NavItem to="/auctions">Auctions</NavItem>

          {/* Seller */}
          {user?.role?.name === "seller" && (
            <>
              <NavItem to="/list">Sell</NavItem>
              <NavItem to="/create-auction">Create Auction</NavItem>
            </>
          )}

          {/* Common */}
          {user && <NavItem to="/dashboard">Dashboard</NavItem>}

          {/* Admin */}
          {user?.role?.name === "admin" && <NavItem to="/admin">Admin</NavItem>}

          {/* Auth */}
          {!user ? (
            <>
              <NavItem to="/login">Login</NavItem>
              <NavItem to="/register">Register</NavItem>
            </>
          ) : (
            <button
              onClick={logout}
              className="px-4 py-2 rounded-lg text-gray-700 hover:text-white hover:bg-primary transition-all duration-200"
            >
              Logout
            </button>
          )}
        </nav>

        {/* Mobile Button */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-gray-700 hover:text-primary"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <motion.nav
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          className="md:hidden bg-white shadow-md px-6 pb-4 space-y-2"
        >
          <NavItem to="/" onClick={() => setOpen(false)}>
            Home
          </NavItem>
          <NavItem to="/auctions" onClick={() => setOpen(false)}>
            Auctions
          </NavItem>

          {user?.role?.name === "seller" && (
            <>
              <NavItem to="/list" onClick={() => setOpen(false)}>
                Sell
              </NavItem>
              <NavItem to="/create-auction" onClick={() => setOpen(false)}>
                Create Auction
              </NavItem>
            </>
          )}

          {user && (
            <NavItem to="/dashboard" onClick={() => setOpen(false)}>
              Dashboard
            </NavItem>
          )}

          {user?.role?.name === "admin" && (
            <NavItem to="/admin" onClick={() => setOpen(false)}>
              Admin
            </NavItem>
          )}

          {!user ? (
            <>
              <NavItem to="/login" onClick={() => setOpen(false)}>
                Login
              </NavItem>
              <NavItem to="/register" onClick={() => setOpen(false)}>
                Register
              </NavItem>
            </>
          ) : (
            <button
              onClick={() => {
                logout();
                setOpen(false);
              }}
              className="block w-full text-left px-4 py-2 rounded-lg text-gray-700 hover:text-white hover:bg-primary transition-all duration-200"
            >
              Logout
            </button>
          )}
        </motion.nav>
      )}
    </header>
  );
}
