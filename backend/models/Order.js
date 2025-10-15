import mongoose from "mongoose"
const orderSchema = new mongoose.Schema(
  {
    auction: { type: mongoose.Schema.Types.ObjectId, ref: "Auction", required: true },
    buyer: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    seller: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    finalPrice: { type: Number, required: true },
    commissionFee: { type: Number, required: true },
    shippingFee: { type: Number, default: 0 },
    totalAmount: { type: Number, required: true },
    status: { type: String, default: "Pending" },
    shippingAddress: { type: String, required: true },
    trackingNumber: { type: String },
  },
  { timestamps: true },
)
export default mongoose.model("Order", orderSchema)
