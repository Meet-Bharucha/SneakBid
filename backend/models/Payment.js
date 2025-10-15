import mongoose from "mongoose"
const paymentSchema = new mongoose.Schema(
  {
    order: { type: mongoose.Schema.Types.ObjectId, ref: "Order", required: true },
    paymentMethod: { type: String, required: true },
    transactionId: { type: String, required: true },
    amount: { type: Number, required: true },
    currency: { type: String, default: "USD" },
    status: { type: String, default: "Pending" },
    paymentDate: { type: Date },
    refundAmount: { type: Number, default: 0 },
  },
  { timestamps: true },
)
export default mongoose.model("Payment", paymentSchema)
