"use client"

import { useEffect, useMemo, useState } from "react"
import { useParams } from "react-router-dom"
import api from "../services/api"
import { io } from "socket.io-client"
import { motion } from "framer-motion"
import React from "react"

const socket = io("http://localhost:8000", { autoConnect: false })

export default function AuctionDetail() {
  const { id } = useParams()
  const [auction, setAuction] = useState(null)
  const [bids, setBids] = useState([])
  const [email, setEmail] = useState("")
  const [code, setCode] = useState("")
  const [joined, setJoined] = useState(false)
  const [isRegistered, setIsRegistered] = useState(false)
  const [loading, setLoading] = useState(false)

  const primaryImage = useMemo(() => "/sneaker-hero.jpg", [])

  // Load auction & bids
  useEffect(() => {
    api.get(`/auctions/${id}`).then(({ data }) => setAuction(data))
    api.get(`/bids/${id}`).then(({ data }) => setBids(data))
  }, [id])

  // Socket.IO real-time updates
  useEffect(() => {
    if (!joined) return
    socket.connect()
    socket.emit("join-auction", id)

    socket.on("bid-update", (payload) => {
      if (payload.auctionId === id) {
        setAuction((a) => ({ ...a, currentBid: payload.currentBid, totalBids: payload.totalBids }))
        setBids((prev) => [
          {
            bidAmount: payload.bid.amount,
            bidder: { username: "You" },
            bidTime: new Date().toISOString(),
          },
          ...prev,
        ])
      }
    })

    return () => {
      socket.emit("leave-auction", id)
      socket.disconnect()
    }
  }, [id, joined])

  // Register user (send email to receive secret code)
  const handleRegister = async () => {
    if (!email) return alert("Please enter your email")
    setLoading(true)
    try {
      await api.post(`/auctions/${id}/register`, { email })
      setIsRegistered(true)
      alert("Secret code sent to your email!")
    } catch (err) {
      console.error(err)
      alert(err.response?.data?.message || "Registration failed")
    } finally {
      setLoading(false)
    }
  }

  // Enter auction with secret code
  const handleEnterAuction = async () => {
    if (!code) return alert("Enter your secret code")
    setLoading(true)
    try {
      await api.post(`/auctions/${id}/verify-code`, { secretCode: code })
      setJoined(true)
      alert("You have entered the auction!")
    } catch (err) {
      console.error(err)
      alert(err.response?.data?.message || "Invalid code")
    } finally {
      setLoading(false)
    }
  }

  // Place a bid
  const handlePlaceBid = async () => {
    if (!auction || !amount) return
    setLoading(true)
    try {
      await api.post("/bids", { auctionId: id, amount: Number(amount) })
      setAmount("")
    } catch (err) {
      console.error(err)
      alert(err.response?.data?.message || "Bid failed")
    } finally {
      setLoading(false)
    }
  }

  const [amount, setAmount] = useState("")

  if (!auction) return <p className="text-center mt-10">Loading auction...</p>
  const s = auction.sneaker

  return (
    <div className="max-w-5xl mx-auto p-6 space-y-6">
      <motion.div
        className="grid md:grid-cols-2 gap-6"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <img
          src={primaryImage || "/placeholder.svg"}
          alt="Sneaker"
          className="w-full h-80 object-cover rounded-2xl shadow-lg"
        />
        <div className="glass p-6 space-y-4 rounded-2xl shadow-lg">
          <h1 className="text-3xl font-bold">{s.brand} {s.model}</h1>
          <p className="text-gray-600">Size {s.size} • {s.condition}</p>
          <p className="text-gray-500">{s.description}</p>

          <div className="flex items-center justify-between py-2">
            <span className="font-medium">Current Bid</span>
            <span className="text-primary text-2xl font-extrabold">₹{auction.currentBid?.toFixed(2)}</span>
          </div>

          {!isRegistered ? (
            <div className="space-y-2">
              <input
                className="input w-full"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <button
                className="btn w-full"
                onClick={handleRegister}
                disabled={loading}
              >
                {loading ? "Sending..." : "Enter Auction"}
              </button>
            </div>
          ) : !joined ? (
            <div className="space-y-2">
              <input
                className="input w-full"
                placeholder="Enter secret code"
                value={code}
                onChange={(e) => setCode(e.target.value)}
              />
              <button
                className="btn w-full"
                onClick={handleEnterAuction}
                disabled={loading}
              >
                {loading ? "Verifying..." : "Join Auction"}
              </button>
            </div>
          ) : (
            <div className="space-y-2">
              <input
                className="input w-full"
                placeholder="Your bid amount"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
              />
              <button
                className="btn w-full"
                onClick={handlePlaceBid}
                disabled={loading}
              >
                {loading ? "Placing bid..." : "Place Bid"}
              </button>
            </div>
          )}
        </div>
      </motion.div>

      <motion.div
        className="glass p-6 rounded-2xl shadow-lg"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-xl font-semibold mb-4">Recent Bids</h2>
        {bids.length === 0 ? (
          <p className="text-gray-500">No bids yet.</p>
        ) : (
          <ul className="divide-y divide-gray-200/10">
            {bids.map((b, i) => (
              <li key={i} className="flex items-center justify-between py-2">
                <span className="font-medium text-gray-800">{b?.bidder?.username || "User"}</span>
                <span className="font-semibold text-primary">₹{b.bidAmount?.toFixed(2)}</span>
              </li>
            ))}
          </ul>
        )}
      </motion.div>
    </div>
  )
}
