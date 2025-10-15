"use client";

import { useEffect, useState } from "react";
import React from "react";
import api from "../services/api";
import { AuthContext } from "../context/AuthContext";
import { useContext } from "react";

export default function AdminPanel() {
  const { user: admin } = useContext(AuthContext); // current admin
  const [users, setUsers] = useState([]);
  const [pendingSneakers, setPendingSneakers] = useState([]);
  const [pendingAuctions, setPendingAuctions] = useState([]);

  const load = async () => {
    const [u, s, a] = await Promise.all([
      api.get("/users"),
      api.get("/sneakers/pending"),
      api.get("/auctions?status=Pending"),
    ]);

    // filter out current admin
    const filteredUsers = u.data.filter((u) => u._id !== admin._id);

    setUsers(filteredUsers);
    setPendingSneakers(s.data);
    setPendingAuctions(a.data);
  };

  useEffect(() => {
    load();
  }, []);

  const suspendUser = async (id, status) => {
    await api.patch(`/users/${id}/status`, { status });
    load();
  };

  const approveSneaker = async (id) => {
    await api.patch(`/sneakers/${id}/approve`);
    load();
  };

  const approveAuction = async (id) => {
    await api.put(`/auctions/${id}/approve`);
    load();
  };

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-10">
      <h1 className="text-3xl font-bold text-center mb-6 text-gray-900">
        Admin Dashboard
      </h1>

      {/* USERS TABLE */}
      <section className="bg-white rounded-2xl shadow-lg p-6">
        <h2 className="text-xl font-semibold mb-4">👥 User Management</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left border-collapse">
            <thead className="bg-gray-100 text-gray-700 uppercase text-xs">
              <tr>
                <th className="p-3">Username</th>
                <th className="p-3">Role</th>
                <th className="p-3">Status</th>
                <th className="p-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr
                  key={u._id}
                  className="border-b border-gray-200 hover:bg-gray-50 transition"
                >
                  <td className="p-3 font-medium">{u.username}</td>
                  <td className="p-3 capitalize">{u?.role?.name}</td>
                  <td className="p-3">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        u.status === "Active"
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {u.status}
                    </span>
                  </td>
                  <td className="p-3 text-right">
                    {u.status === "Active" ? (
                      <button
                        onClick={() => suspendUser(u._id, "Suspended")}
                        className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg transition"
                      >
                        Suspend
                      </button>
                    ) : (
                      <button
                        onClick={() => suspendUser(u._id, "Active")}
                        className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded-lg transition"
                      >
                        Activate
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* PENDING SNEAKERS */}
      <section className="bg-white rounded-2xl shadow-lg p-6">
        <h2 className="text-xl font-semibold mb-4">👟 Pending Sneaker Listings</h2>
        {pendingSneakers.length === 0 ? (
          <p className="text-gray-600">No pending sneakers found.</p>
        ) : (
          <ul className="divide-y divide-gray-200">
            {pendingSneakers.map((s) => (
              <li
                key={s._id}
                className="flex items-center justify-between py-3"
              >
                <div className="flex flex-col">
                  <span className="font-medium">
                    {s.brand} {s.model} <span className="text-gray-500">({s.size})</span>
                  </span>
                  <span className="text-sm text-gray-400">
                    By {s?.seller?.username}
                  </span>
                </div>
                <button
                  onClick={() => approveSneaker(s._id)}
                  className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded-lg transition"
                >
                  Approve
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* PENDING AUCTIONS */}
      <section className="bg-white rounded-2xl shadow-lg p-6">
        <h2 className="text-xl font-semibold mb-4">💸 Pending Auctions</h2>
        {pendingAuctions.length === 0 ? (
          <p className="text-gray-600">No pending auctions found.</p>
        ) : (
          <ul className="divide-y divide-gray-200">
            {pendingAuctions.map((a) => (
              <li
                key={a._id}
                className="flex items-center justify-between py-3"
              >
                <div className="flex flex-col">
                  <span className="font-medium">
                    {a?.sneaker?.brand} {a?.sneaker?.model}{" "}
                    <span className="text-gray-500">
                      (₹{a.startingPrice}) — {a?.sneaker?.seller?.username}
                    </span>
                  </span>
                  <span className="text-sm text-gray-400">
                    Ends: {new Date(a.endTime).toLocaleString()}
                  </span>
                </div>
                <button
                  onClick={() => approveAuction(a._id)}
                  className="bg-emerald-500 hover:bg-emerald-600 text-white px-3 py-1 rounded-lg transition"
                >
                  Approve
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
