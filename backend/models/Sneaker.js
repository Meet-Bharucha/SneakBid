import mongoose from "mongoose"
const sneakerSchema = new mongoose.Schema(
  {
    brand: { type: String, required: true },
    model: { type: String, required: true },
    colorWay: { type: String },
    size: { type: Number, required: true },
    condition: { type: String, required: true },
    description: { type: String },
    releaseDate: { type: Date },
    retailPrice: { type: Number },
    sku: { type: String },
    category: { type: mongoose.Schema.Types.ObjectId, ref: "Category" },
    seller: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    status: { type: String, default: "Pending" },
    isAuthenticated: { type: Boolean, default: false },
  },
  { timestamps: true },
)

// In Sneaker model, after schema definition
sneakerSchema.virtual("images", {
  ref: "SneakerImage",
  localField: "_id",
  foreignField: "sneaker",
});

sneakerSchema.set("toObject", { virtuals: true });
sneakerSchema.set("toJSON", { virtuals: true });

export default mongoose.model("Sneaker", sneakerSchema)
