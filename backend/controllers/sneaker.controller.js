// // import Sneaker from "../models/Sneaker.js"
// // import SneakerImage from "../models/SneakerImage.js"
// // import mongoose from "mongoose"

// // export const createSneaker = async (req, res) => {
// //   try {
// //     const {
// //       brand,
// //       model,
// //       colorWay,
// //       size,
// //       condition,
// //       description,
// //       releaseDate,
// //       retailPrice,
// //       sku,
// //       category,
// //       images,
// //     } = req.body

// //     // 1️⃣ Check required fields
// //     if (!brand || !model || !size || !category) {
// //       return res.status(400).json({ message: "Brand, model, size, and category are required" })
// //     }

// //     // 2️⃣ Validate category is a valid ObjectId
// //     if (!mongoose.Types.ObjectId.isValid(category)) {
// //       return res.status(400).json({ message: "Invalid category ID" })
// //     }

// //     // 3️⃣ Ensure size is a number
// //     const sneakerSize = Number(size)
// //     if (isNaN(sneakerSize)) {
// //       return res.status(400).json({ message: "Size must be a number" })
// //     }

// //     // 4️⃣ Create sneaker document
// //     const sneaker = await Sneaker.create({
// //       brand,
// //       model,
// //       colorWay,
// //       size: sneakerSize,
// //       condition,
// //       description,
// //       releaseDate,
// //       retailPrice,
// //       sku,
// //       category,
// //       seller: req.user._id, // assuming you have auth middleware
// //       status: "Pending",
// //       isAuthenticated: false,
// //     })

// //     // 5️⃣ Insert images if provided
// //     if (Array.isArray(images) && images.length > 0) {
// //       const docs = images.map((url, idx) => ({
// //         sneaker: sneaker._id,
// //         imageUrl: url,
// //         isPrimary: idx === 0,
// //       }))
// //       await SneakerImage.insertMany(docs)
// //     }

// //     // 6️⃣ Populate category & seller for response
// //     const populatedSneaker = await Sneaker.findById(sneaker._id).populate("category seller")

// //     return res.status(201).json(populatedSneaker)
// //   } catch (error) {
// //     console.error(error)
// //     return res.status(500).json({ message: "Server error", error: error.message })
// //   }
// // }


// // export const listSneakers = async (req, res) => {
// //   const { q, brand, size, min, max, category } = req.query
// //   const filter = { status: "Approved" }
// //   if (q) filter.$text = { $search: q }
// //   if (brand) filter.brand = brand
// //   if (size) filter.size = Number(size)
// //   if (category) filter.category = category
// //   if (min || max) filter.retailPrice = { ...(min && { $gte: Number(min) }), ...(max && { $lte: Number(max) }) }
// //   const data = await Sneaker.find(filter).populate("category seller")
// //   res.json(data)
// // }

// // export const approveSneaker = async (req, res) => {
// //   const { id } = req.params
// //   const updated = await Sneaker.findByIdAndUpdate(id, { status: "Approved", isAuthenticated: true }, { new: true })
// //   res.json(updated)
// // }

// // import Sneaker from "../models/Sneaker.js";
// // import SneakerImage from "../models/SneakerImage.js";
// // import mongoose from "mongoose";

// // export const createSneaker = async (req, res) => {
// //   try {
// //     const {
// //       brand,
// //       model,
// //       colorWay,
// //       size,
// //       condition,
// //       description,
// //       releaseDate,
// //       retailPrice,
// //       sku,
// //       category,
// //     } = req.body;

// //     if (!brand || !model || !size || !category) {
// //       return res.status(400).json({ message: "Brand, model, size, and category are required" });
// //     }

// //     if (!mongoose.Types.ObjectId.isValid(category)) {
// //       return res.status(400).json({ message: "Invalid category ID" });
// //     }

// //     const sneakerSize = Number(size);
// //     if (isNaN(sneakerSize)) {
// //       return res.status(400).json({ message: "Size must be a number" });
// //     }

// //     const sneaker = await Sneaker.create({
// //       brand,
// //       model,
// //       colorWay,
// //       size: sneakerSize,
// //       condition,
// //       description,
// //       releaseDate,
// //       retailPrice,
// //       sku,
// //       category,
// //       seller: req.user._id,
// //       status: "Pending",
// //       isAuthenticated: false,
// //     });

// //     // Handle uploaded images
// //     if (req.files && req.files.length > 0) {
// //       const docs = req.files.map((file, idx) => ({
// //         sneaker: sneaker._id,
// //         imageUrl: file.filename, // only filename
// //         isPrimary: idx === 0,
// //       }));
// //       await SneakerImage.insertMany(docs);
// //     }
    
// //     const populatedSneaker = await Sneaker.findById(sneaker._id)
// //       .populate("category seller")
// //       .populate("images"); // now works due to virtual

// //     return res.status(201).json(populatedSneaker);
// //   } catch (error) {
// //     console.error(error);
// //     return res.status(500).json({ message: "Server error", error: error.message });
// //   }
// // };

// // export const listSneakers = async (req, res) => {
// //   try {
// //     const { q, brand, size, min, max, category } = req.query;
// //     const filter = { status: "Approved" };

// //     if (q) filter.$text = { $search: q };
// //     if (brand) filter.brand = brand;
// //     if (size) filter.size = Number(size);
// //     if (category) filter.category = category;
// //     if (min || max) filter.retailPrice = { ...(min && { $gte: Number(min) }), ...(max && { $lte: Number(max) }) };

// //     const sneakers = await Sneaker.find(filter)
// //       .populate("category seller")
// //       .populate({
// //         path: "images",
// //         select: "imageUrl isPrimary",
// //       });

// //     // Prepend /uploads for image URL
// //     const response = sneakers.map((s) => ({
// //       ...s.toObject(),
// //       images: s.images.map((img) => ({
// //         ...img.toObject(),
// //         imageUrl: img.imageUrl.startsWith("/uploads/") ? img.imageUrl : `/uploads/${img.imageUrl}`,
// //       })),
// //     }));

// //     res.json(response);
// //   } catch (error) {
// //     console.error(error);
// //     res.status(500).json({ message: "Server error", error: error.message });
// //   }
// // };


// // export const approveSneaker = async (req, res) => {
// //   const { id } = req.params;
// //   const updated = await Sneaker.findByIdAndUpdate(id, { status: "Approved", isAuthenticated: true }, { new: true });
// //   res.json(updated);
// // };

// import Sneaker from "../models/Sneaker.js";
// import SneakerImage from "../models/SneakerImage.js";
// import mongoose from "mongoose";

// // Create a new sneaker listing
// export const createSneaker = async (req, res) => {
//   try {
//     const {
//       brand,
//       model,
//       colorWay,
//       size,
//       condition,
//       description,
//       releaseDate,
//       retailPrice,
//       sku,
//       category,
//     } = req.body;

//     // Required fields check
//     if (!brand || !model || !size || !category) {
//       return res.status(400).json({ message: "Brand, model, size, and category are required" });
//     }

//     // Validate category ObjectId
//     if (!mongoose.Types.ObjectId.isValid(category)) {
//       return res.status(400).json({ message: "Invalid category ID" });
//     }

//     // Ensure size is a number
//     const sneakerSize = Number(size);
//     if (isNaN(sneakerSize)) {
//       return res.status(400).json({ message: "Size must be a number" });
//     }

//     // Create sneaker document
//     const sneaker = await Sneaker.create({
//       brand,
//       model,
//       colorWay,
//       size: sneakerSize,
//       condition,
//       description,
//       releaseDate,
//       retailPrice,
//       sku,
//       category,
//       seller: req.user._id,
//       status: "Pending",
//       isAuthenticated: false,
//     });

//     // Handle uploaded images
//     if (req.files && req.files.length > 0) {
//       const docs = req.files.map((file, idx) => ({
//         sneaker: sneaker._id,
//         imageUrl: file.filename.startsWith("/uploads/") ? file.filename : `/uploads/${file.filename}`,
//         isPrimary: idx === 0,
//       }));
//       await SneakerImage.insertMany(docs);
//     }

//     // Populate category, seller, and images for response
//     const populatedSneaker = await Sneaker.findById(sneaker._id)
//       .populate("category seller")
//       .populate("images");

//     return res.status(201).json(populatedSneaker);
//   } catch (error) {
//     console.error(error);
//     return res.status(500).json({ message: "Server error", error: error.message });
//   }
// };

// // List all approved sneakers
// export const listSneakers = async (req, res) => {
//   try {
//     const sneakers = await Sneaker.find({ status: "Approved" })
//       .populate("category seller")
//       .populate("images");

//     const response = sneakers.map((s) => ({
//       ...s.toObject(),
//       images: s.images.map((img) => {
//         let url = img.imageUrl;
//         // If imageUrl starts with http or https, leave it as is
//         if (!url.startsWith("http") && !url.startsWith("/")) {
//           url = `${url}`;
//         }
//         return { ...img.toObject(), imageUrl: url };
//       }),
//     }));

//     res.json(response);
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ message: "Server error" });
//   }
// };


// // Approve a sneaker listing (admin only)
// export const approveSneaker = async (req, res) => {
//   const { id } = req.params;
//   const updated = await Sneaker.findByIdAndUpdate(
//     id,
//     { status: "Approved", isAuthenticated: true },
//     { new: true }
//   );
//   res.json(updated);
// };

import Sneaker from "../models/Sneaker.js";
import SneakerImage from "../models/SneakerImage.js";
import mongoose from "mongoose";
import path from "path";
import fs from "fs";

// Create a new sneaker listing
export const createSneaker = async (req, res) => {
  try {
    const {
      brand,
      model,
      colorWay,
      size,
      condition,
      description,
      releaseDate,
      retailPrice,
      sku,
      category,
    } = req.body;

    // 1️⃣ Required fields check
    if (!brand || !model || !size || !category) {
      return res.status(400).json({
        message: "Brand, model, size, and category are required",
      });
    }

    // 2️⃣ Validate category ObjectId
    if (!mongoose.Types.ObjectId.isValid(category)) {
      return res.status(400).json({ message: "Invalid category ID" });
    }

    // 3️⃣ Ensure size is a number
    const sneakerSize = Number(size);
    if (isNaN(sneakerSize)) {
      return res.status(400).json({ message: "Size must be a number" });
    }

    // 4️⃣ Create sneaker document
    const sneaker = await Sneaker.create({
      brand,
      model,
      colorWay,
      size: sneakerSize,
      condition,
      description,
      releaseDate,
      retailPrice,
      sku,
      category,
      seller: req.user._id,
      status: "Pending",
      isAuthenticated: false,
    });

    // 5️⃣ Handle uploaded images
    if (req.files && req.files.length > 0) {
      const docs = req.files.map((file, idx) => {
        const ext = path.extname(file.originalname);
        const timestampFilename = `${Date.now()}-${Math.floor(Math.random() * 1000)}${ext}`;
        const uploadPath = path.join("uploads", timestampFilename);

        // Move file to uploads folder
        fs.renameSync(file.path, uploadPath);

        return {
          sneaker: sneaker._id,
          imageUrl: timestampFilename, // store filename only
          isPrimary: idx === 0,
        };
      });

      await SneakerImage.insertMany(docs);
    }

    // 6️⃣ Populate category, seller, and images for response
    const populatedSneaker = await Sneaker.findById(sneaker._id)
      .populate("category seller")
      .populate({
        path: "images",
        select: "imageUrl isPrimary",
      });

    res.status(201).json(populatedSneaker);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// List all approved sneakers
export const listSneakers = async (req, res) => {
  try {
    const { q, brand, size, min, max, category } = req.query;
    const filter = { status: "Approved" };

    if (q) filter.$text = { $search: q };
    if (brand) filter.brand = brand;
    if (size) filter.size = Number(size);
    if (category) filter.category = category;
    if (min || max)
      filter.retailPrice = {
        ...(min && { $gte: Number(min) }),
        ...(max && { $lte: Number(max) }),
      };

    const sneakers = await Sneaker.find(filter)
      .populate("category seller")
      .populate({
        path: "images",
        select: "imageUrl isPrimary",
      });

    // Use virtual `fullUrl` for frontend-ready image paths
    const response = sneakers.map((s) => ({
      ...s.toObject(),
      images: s.images.map((img) => ({
        ...img.toObject(),
        imageUrl: img.fullUrl, // virtual field
      })),
      primaryImage:
        s.images.find((i) => i.isPrimary)?.fullUrl ||
        s.images[0]?.fullUrl ||
        "/placeholder.svg",
    }));

    res.json(response);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Approve sneaker (admin only)
export const approveSneaker = async (req, res) => {
  try {
    const { id } = req.params;
    const updated = await Sneaker.findByIdAndUpdate(
      id,
      { status: "Approved", isAuthenticated: true },
      { new: true }
    );

    if (!updated) return res.status(404).json({ message: "Sneaker not found" });

    res.json(updated);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
