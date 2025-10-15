import mongoose from "mongoose"
const bankDetailSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    accountNumber: { type: String, required: true },
    ifscCode: { type: String },
    bankName: { type: String },
    upiId: { type: String },
  },
  { timestamps: { createdAt: true, updatedAt: false } },
)
export default mongoose.model("UserBankDetail", bankDetailSchema)
