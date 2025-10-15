import mongoose from "mongoose"
const categorySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, unique: true }, // CategoryName
    description: { type: String },
    parentCategory: { type: mongoose.Schema.Types.ObjectId, ref: "Category" },
  },
  { timestamps: true },
)
export default mongoose.model("Category", categorySchema)
