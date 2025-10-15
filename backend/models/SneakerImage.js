// import mongoose from "mongoose";

// const sneakerImageSchema = new mongoose.Schema(
//   {
//     sneaker: { type: mongoose.Schema.Types.ObjectId, ref: "Sneaker", required: true },
//     imageUrl: { 
//       type: String, 
//       required: true,
//       set: (v) => v.startsWith("/uploads/") ? v : `/uploads/${v}` 
//     },
//     isPrimary: { type: Boolean, default: false },
//   },
//   { timestamps: { createdAt: true, updatedAt: false } }
// );

// export default mongoose.model("SneakerImage", sneakerImageSchema);

import mongoose from "mongoose";

const sneakerImageSchema = new mongoose.Schema(
  {
    sneaker: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Sneaker",
      required: true,
    },
    imageUrl: {
      type: String,
      required: true, // store only the filename
    },
    isPrimary: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: { createdAt: true, updatedAt: false }, // only store createdAt
  }
);

// Virtual to get full URL for frontend
sneakerImageSchema.virtual("fullUrl").get(function () {
  return `/uploads/${this.imageUrl}`;
});

// Ensure virtuals are included in JSON output
sneakerImageSchema.set("toJSON", { virtuals: true });
sneakerImageSchema.set("toObject", { virtuals: true });

export default mongoose.model("SneakerImage", sneakerImageSchema);
