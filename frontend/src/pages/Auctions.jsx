"use client"

import { useEffect, useState } from "react"
import api from "../services/api"
import React from "react"
import AuctionCard from "../components/AuctionCard"

export default function Auctions() {
  const [auctions, setAuctions] = useState([])
  const [q, setQ] = useState("")

  useEffect(() => {
    api.get("/auctions").then(({ data }) => setAuctions(data))
  }, [])

  return (
    <div className="max-w-6xl mx-auto p-4">
      <div className="flex gap-2 mb-4">
        <input className="input flex-1" placeholder="Search..." value={q} onChange={(e) => setQ(e.target.value)} />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {auctions
          .filter((a) => `${a?.sneaker?.brand} ${a?.sneaker?.model}`.toLowerCase().includes(q.toLowerCase()))
          .map((a) => (
            <AuctionCard key={a._id} auction={a} />
          ))}
      </div>
    </div>
  )
}
