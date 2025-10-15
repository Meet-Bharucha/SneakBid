import Auction from "../models/Auction.js"
import Bid from "../models/Bid.js"
import { emitBidUpdate } from "../server.js"

export const placeBid = async (req, res) => {
  const { auctionId, amount, maxBidAmount } = req.body
  const auction = await Auction.findById(auctionId)
  if (!auction) return res.status(404).json({ message: "Auction not found" })
  const now = new Date()
  if (now < auction.startTime || now > auction.endTime || auction.status !== "Active") {
    return res.status(400).json({ message: "Auction not active" })
  }
  const minRequired = auction.currentBid + auction.bidIncrement
  if (amount < minRequired) {
    return res.status(400).json({ message: `Minimum bid is ${minRequired}` })
  }

  const bid = await Bid.create({
    auction: auctionId,
    bidder: req.user._id,
    bidAmount: amount,
    maxBidAmount: maxBidAmount || null,
    isProxyBid: !!maxBidAmount,
  })

  auction.currentBid = amount
  auction.totalBids += 1
  await auction.save()

  emitBidUpdate(auctionId, {
    auctionId,
    currentBid: auction.currentBid,
    totalBids: auction.totalBids,
    bid: {
      bidder: req.user._id,
      amount,
      maxBidAmount: maxBidAmount || null,
    },
  })

  res.status(201).json({ bid, currentBid: auction.currentBid, totalBids: auction.totalBids })
}

export const getBids = async (req, res) => {
  const { auctionId } = req.params
  const bids = await Bid.find({ auction: auctionId })
    .populate("bidder", "username firstName lastName")
    .sort({ bidTime: -1 })
  res.json(bids)
}
