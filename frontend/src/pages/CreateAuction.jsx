"use client";
import React, { useEffect, useState } from "react";
import api from "../services/api";

export default function CreateAuction() {
  const [form, setForm] = useState({
    sneakerId: "",
    startingPrice: "",
    reservePrice: "",
    startTime: "",
    endTime: "",
    bidIncrement: 5,
  });
  const [sneakers, setSneakers] = useState([]);

  useEffect(() => {
    // Fetch seller's approved sneakers
    api.get("/sneakers?mine=true").then(({ data }) => {
      setSneakers(data.filter((s) => s.status === "Approved"));
    });
  }, []);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!form.sneakerId) return alert("Select a sneaker");
    try {
      await api.post("/auctions", form);
      alert("Auction created and pending admin approval.");
      setForm({
        sneakerId: "",
        startingPrice: "",
        reservePrice: "",
        startTime: "",
        endTime: "",
        bidIncrement: 5,
      });
    } catch (err) {
      alert(err.response?.data?.message || "Error creating auction");
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-4 space-y-4">
      <h1 className="text-2xl font-bold">Create Auction</h1>

      <form className="grid grid-cols-1 md:grid-cols-2 gap-3" onSubmit={onSubmit}>
        <select
          name="sneakerId"
          value={form.sneakerId}
          onChange={onChange}
          className="input md:col-span-2"
        >
          <option value="">Select Sneaker</option>
          {sneakers.map((s) => (
            <option key={s._id} value={s._id}>
              {s.brand} {s.model} ({s.size})
            </option>
          ))}
        </select>

        <input
          name="startingPrice"
          placeholder="Starting Price"
          value={form.startingPrice}
          onChange={onChange}
          className="input"
          type="number"
        />

        <input
          name="reservePrice"
          placeholder="Reserve Price (optional)"
          value={form.reservePrice}
          onChange={onChange}
          className="input"
          type="number"
        />

        <input
          name="bidIncrement"
          placeholder="Bid Increment"
          value={form.bidIncrement}
          onChange={onChange}
          className="input"
          type="number"
        />

        <input
          name="startTime"
          type="datetime-local"
          value={form.startTime}
          onChange={onChange}
          className="input"
        />

        <input
          name="endTime"
          type="datetime-local"
          value={form.endTime}
          onChange={onChange}
          className="input"
        />

        <button type="submit" className="btn md:col-span-2">
          Submit for Approval
        </button>
      </form>
    </div>
  );
}
