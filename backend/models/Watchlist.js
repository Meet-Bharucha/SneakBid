import mongoose from "mongoose"
const watchlistSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    sneaker: { type: mongoose.Schema.Types.ObjectId, ref: "Sneaker", required: true },
  },
  { timestamps: { createdAt: "addedAt", updatedAt: true } },
)
watchlistSchema.index({ user: 1, sneaker: 1 }, { unique: true })
export default mongoose.model("Watchlist", watchlistSchema)
