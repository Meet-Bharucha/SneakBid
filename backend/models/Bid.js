import mongoose from "mongoose"
const bidSchema = new mongoose.Schema(
  {
    auction: { type: mongoose.Schema.Types.ObjectId, ref: "Auction", required: true },
    bidder: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    bidAmount: { type: Number, required: true },
    maxBidAmount: { type: Number },
    isProxyBid: { type: Boolean, default: false },
    isWinning: { type: Boolean, default: false },
    status: { type: String, default: "Active" },
  },
  { timestamps: { createdAt: "bidTime", updatedAt: true } },
)
export default mongoose.model("Bid", bidSchema)
