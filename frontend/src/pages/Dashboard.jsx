"use client"

import { useEffect, useState } from "react"
import React from "react"
import api from "../services/api"

export default function Dashboard() {
  const [watchlist, setWatchlist] = useState([])
  const [orders, setOrders] = useState([])

  useEffect(() => {
    api.get("/watchlist").then(({ data }) => setWatchlist(data))
    api.get("/orders").then(({ data }) => setOrders(data))
  }, [])

  return (
    <div className="max-w-5xl mx-auto p-4 grid md:grid-cols-2 gap-4">
      <div className="glass p-4">
        <h2 className="font-semibold mb-2">Watchlist</h2>
        <ul className="space-y-2">
          {watchlist.map((w) => (
            <li key={w._id} className="flex items-center justify-between">
              <span>
                {w?.sneaker?.brand} {w?.sneaker?.model}
              </span>
              <span className="text-sm text-gray-400">{w.addedAt?.slice(0, 10)}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="glass p-4">
        <h2 className="font-semibold mb-2">Orders</h2>
        <ul className="space-y-2">
          {orders.map((o) => (
            <li key={o._id} className="flex items-center justify-between">
              <span>{o.status}</span>
              <span className="text-primary font-semibold">${o.totalAmount?.toFixed?.(2) || o.totalAmount}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
