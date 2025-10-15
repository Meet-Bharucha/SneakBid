import { Router } from "express"
import Watchlist from "../models/Watchlist.js"
import { protect } from "../middleware/auth.js"
const router = Router()

router.get("/", protect, async (req, res) => {
  const items = await Watchlist.find({ user: req.user._id }).populate({
    path: "sneaker",
    populate: ["category", "seller"],
  })
  res.json(items)
})

router.post("/", protect, async (req, res) => {
  const { sneakerId } = req.body
  const item = await Watchlist.create({ user: req.user._id, sneaker: sneakerId })
  res.status(201).json(item)
})

router.delete("/:id", protect, async (req, res) => {
  await Watchlist.deleteOne({ _id: req.params.id, user: req.user._id })
  res.json({ ok: true })
})

export default router
