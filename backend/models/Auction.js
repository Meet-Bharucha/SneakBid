import mongoose from "mongoose"
const auctionSchema = new mongoose.Schema(
  {
    sneaker: { type: mongoose.Schema.Types.ObjectId, ref: "Sneaker", required: true },
    seller: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    startingPrice: { type: Number, required: true },
    reservePrice: { type: Number },
    currentBid: { type: Number, default: 0 },
    bidIncrement: { type: Number, default: 5.0 },
    startTime: { type: Date, required: true },
    endTime: { type: Date, required: true },
    status: { type: String, default: "Active" },
    winner: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    totalBids: { type: Number, default: 0 },
    viewCount: { type: Number, default: 0 },
  },
  { timestamps: true },
)
export default mongoose.model("Auction", auctionSchema)
