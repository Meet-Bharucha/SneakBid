import mongoose from "mongoose"
const reviewSchema = new mongoose.Schema(
  {
    order: { type: mongoose.Schema.Types.ObjectId, ref: "Order", required: true },
    reviewer: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    reviewee: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    rating: { type: Number, required: true, min: 1, max: 5 },
    reviewText: { type: String },
    reviewType: { type: String, required: true },
    isPublic: { type: Boolean, default: true },
  },
  { timestamps: true },
)
export default mongoose.model("Review", reviewSchema)
