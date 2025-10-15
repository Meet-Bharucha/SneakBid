import mongoose from "mongoose"
const auctionCodeSchema = new mongoose.Schema(
  {
    auction: { type: mongoose.Schema.Types.ObjectId, ref: "Auction", required: true },
    secretCode: { type: String, required: true },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: { createdAt: true, updatedAt: false } },
)
export default mongoose.model("AuctionCode", auctionCodeSchema)
