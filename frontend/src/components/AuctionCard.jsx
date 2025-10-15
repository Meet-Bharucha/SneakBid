// "use client"
// import { Link } from "react-router-dom"
// import { motion } from "framer-motion"
// import React from "react"

// export default function AuctionCard({ auction }) {
//   const s = auction?.sneaker
//   const primaryImage = s?.images?.[0]?.imageUrl || "/sneaker-primary-image.jpg"
//   return (
//     <motion.div
//       whileHover={{ y: -6, scale: 1.01 }}
//       whileTap={{ scale: 0.995 }}
//       className="elevate"
//       initial={{ opacity: 0, y: 12 }}
//       whileInView={{ opacity: 1, y: 0 }}
//       viewport={{ once: true, amount: 0.2 }}
//       transition={{ duration: 0.25 }}
//     >
//       <Link to={`/auction/${auction._id}`} className="text-reset">
//         <div className="glass shadow-soft h-full rounded-2xl overflow-hidden transition-all">
//           <img
//             src={primaryImage || "/placeholder.svg"}
//             alt={`${s?.brand} ${s?.model}`}
//             className="w-full"
//             style={{ height: 220, objectFit: "cover" }}
//           />
//           <div className="p-3">
//             <h3 className="text-base font-semibold mb-1" style={{ color: "var(--fg)" }}>
//               {s?.brand} {s?.model}
//             </h3>
//             <div className="text-sm mb-2" style={{ color: "rgba(15,23,42,0.6)" }}>
//               Size {s?.size} • {s?.condition}
//             </div>
//             <div className="flex items-center justify-between">
//               <span className="font-bold" style={{ color: "var(--primary)" }}>
//                 ₹{auction.currentBid.toFixed(2)}
//               </span>
//               <span className="text-sm" style={{ color: "rgba(15,23,42,0.55)" }}>
//                 {auction.totalBids} bids
//               </span>
//             </div>
//           </div>
//         </div>
//       </Link>
//     </motion.div>
//   )
// }

"use client";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import React from "react";

export default function AuctionCard({ auction }) {
  const s = auction?.sneaker;
  const primaryImage = s?.images?.[0]?.imageUrl || "/placeholder.svg";

  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.02 }}
      whileTap={{ scale: 0.995 }}
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.25 }}
      className="w-full"
    >
      <Link to={`/auction/${auction._id}`} className="block">
        <div className="bg-white/80 backdrop-blur-md rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all">
          <img
            src={primaryImage}
            alt={`${s?.brand} ${s?.model}`}
            className="w-full h-56 object-cover"
          />
          <div className="p-4">
            <h3 className="text-lg font-semibold text-gray-800">
              {s?.brand} {s?.model}
            </h3>
            <p className="text-sm text-gray-500 mt-1">
              Size {s?.size} • {s?.condition}
            </p>
            <div className="mt-2 flex items-center justify-between">
              <span className="font-bold text-gray-900 text-lg">
                ₹{auction.currentBid.toFixed(2)}
              </span>
              <span className="text-sm text-gray-500">{auction.totalBids} bids</span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
