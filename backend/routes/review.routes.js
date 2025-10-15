import { Router } from "express"
import Review from "../models/Review.js"
import { protect } from "../middleware/auth.js"
const router = Router()

router.get("/user/:userId", async (req, res) => {
  const reviews = await Review.find({ reviewee: req.params.userId }).populate("reviewer", "username")
  res.json(reviews)
})

router.post("/", protect, async (req, res) => {
  const doc = await Review.create(req.body)
  res.status(201).json(doc)
})

export default router
