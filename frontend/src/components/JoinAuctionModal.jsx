"use client";
import { motion, AnimatePresence } from "framer-motion";
import React, { useState } from "react";

function JoinAuctionModal({ open, onClose, onSubmit }) {
  const [email, setEmail] = useState("");

  const handleSubmit = async () => {
    if (!email) return alert("Please enter your email");
    await onSubmit(email);
    setEmail("");
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <motion.div className="bg-card p-6 rounded-3xl w-96 shadow-xl space-y-4"
            initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.8, opacity: 0 }}>
            <h2 className="text-xl font-bold text-center">Join Auction</h2>
            <p className="text-gray-400 text-sm text-center">Enter your email to receive your secret code</p>
            <input
              className="input w-full"
              placeholder="Email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <div className="flex justify-between gap-3">
              <button onClick={onClose} className="btn w-full bg-gray-600 hover:bg-gray-700 text-white">Cancel</button>
              <button onClick={handleSubmit} className="btn w-full bg-primary hover:bg-teal-500 text-black">Send Code</button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default JoinAuctionModal;
