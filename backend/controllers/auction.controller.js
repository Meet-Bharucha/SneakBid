import Auction from "../models/Auction.js"
import Sneaker from "../models/Sneaker.js"
import { sendMail,auctionCodeTemplate } from "../utils/email.js"
import AuctionCode from "../models/AuctionCode.js"
import { generateSecretCode } from "../utils/secretCode.js"

export const createAuction = async (req, res) => {
  const { sneakerId, startingPrice, reservePrice, startTime, endTime, bidIncrement } = req.body
  const sneaker = await Sneaker.findById(sneakerId)
  if (!sneaker || String(sneaker.seller) !== String(req.user._id)) {
    return res.status(400).json({ message: "Invalid sneaker" })
  }
  const auction = await Auction.create({
    sneaker: sneakerId,
    seller: req.user._id,
    startingPrice,
    reservePrice,
    startTime,
    endTime,
    bidIncrement: bidIncrement || 5,
    currentBid: startingPrice,
    status: "Pending",
  })
  const code = await AuctionCode.create({
    auction: auction._id,
    secretCode: generateSecretCode(6),
  })
  res.status(201).json({ auction, secretCode: code.secretCode })
}

export const approveAuction = async (req, res) => {
  try {
    const { id } = req.params;
    const updated = await Auction.findByIdAndUpdate(
      id,
      { status: "Active" },
      { new: true }
    );

    if (!updated) return res.status(404).json({ message: "Auction not found" });

    res.json({ message: "Auction approved successfully", auction: updated });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getPendingAuctions = async (req, res) => {
  try {
    const pending = await Auction.find({ status: "Pending" })
      .populate("sneaker seller")
      .sort({ createdAt: -1 });
    res.json(pending);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};


// export const listAuctions = async (req, res) => {
//   const now = new Date()
//   const auctions = await Auction.find({ status: "Active", endTime: { $gt: new Date() } })
//   .populate({
//     path: "sneaker",
//     populate: ["seller", "category", "images"] // include images
//   })
//   .sort({ createdAt: -1 });

// res.json(
//   auctions.map(a => ({
//     ...a.toObject(),
//     sneaker: {
//       ...a.sneaker.toObject(),
//       images: a.sneaker.images.map(img => ({
//         ...img.toObject(),
//         imageUrl: `/uploads/${img.imageUrl}`
//       }))
//     }
//   }))
// );
// }

export const listAuctions = async (req, res) => {
  try {
    const { status } = req.query; // Capture ?status=Pending
    const filter = {};

    if (status) filter.status = status; // apply status filter if provided
    else filter.status = "Active"; // default: only show active auctions to users

    const auctions = await Auction.find(filter)
      .populate({
        path: "sneaker",
        populate: ["seller", "category", "images"],
      })
      .sort({ createdAt: -1 });

    res.json(
      auctions.map((a) => ({
        ...a.toObject(),
        sneaker: {
          ...a.sneaker.toObject(),
          images: a.sneaker.images.map((img) => ({
            ...img.toObject(),
            imageUrl: `/uploads/${img.imageUrl}`,
          })),
        },
      }))
    );
  } catch (err) {
    console.error("Error fetching auctions:", err);
    res.status(500).json({ message: "Server error" });
  }
};

export const getAuction = async (req, res) => {
  const auction = await Auction.findById(req.params.id).populate({
    path: "sneaker",
    populate: ["seller", "category"],
  })
  if (!auction) return res.status(404).json({ message: "Auction not found" })
  res.json(auction)
}

// export const registerForAuction = async (req, res) => {
//   const { id } = req.params
//   const { secretCode } = req.body
//   const codeDoc = await AuctionCode.findOne({ auction: id, secretCode, isActive: true })
//   if (!codeDoc) return res.status(400).json({ message: "Invalid code" })
//   res.json({ message: "Registered", ok: true })
// }
export const registerForAuction = async (req, res) => {
  const { id } = req.params
  const { email } = req.body

  if (!email) return res.status(400).json({ message: "Email is required" })

  const auction = await Auction.findById(id).populate("sneaker")
  if (!auction) return res.status(404).json({ message: "Auction not found" })

  // Check if a code already exists for this user/email and auction
  let codeDoc = await AuctionCode.findOne({ auction: id, email, isActive: true })
  if (!codeDoc) {
    const secretCode = generateSecretCode(6)
    codeDoc = await AuctionCode.create({
      auction: id,
      email,
      secretCode,
      isActive: true,
    })

    // Send email
    await sendMail({
      to: email,
      subject: `Your Secret Code for Auction: ${auction.sneaker.brand} ${auction.sneaker.model}`,
      text: `Hello! Your secret code to join the auction is: ${secretCode}`,
    })
  }

  res.json({
    message: "Secret code sent to your email",
    auctionId: id,
    secretCode: codeDoc.secretCode, // optional: only for debugging, remove in prod
  })
}

export const verifySecretCode = async (req, res) => {
  try {
    const { id } = req.params
    const { secretCode } = req.body

    if (!secretCode) return res.status(400).json({ message: "Secret code is required" })

    const codeDoc = await AuctionCode.findOne({
      auction: id,
      secretCode,
      isActive: true,
    })

    if (!codeDoc) return res.status(400).json({ message: "Invalid or expired code" })

    // Mark code as used
    codeDoc.isActive = false
    await codeDoc.save()

    res.json({ message: "Code verified! You can now join the auction.", ok: true })
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: "Server error" })
  }
}