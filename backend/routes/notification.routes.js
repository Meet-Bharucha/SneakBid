import { Router } from "express"
import Notification from "../models/Notification.js"
import { protect } from "../middleware/auth.js"
const router = Router()

router.get("/", protect, async (req, res) => {
  const items = await Notification.find({ user: req.user._id }).sort({ createdAt: -1 })
  res.json(items)
})

router.patch("/:id/read", protect, async (req, res) => {
  const n = await Notification.findOneAndUpdate(
    { _id: req.params.id, user: req.user._id },
    { isRead: true },
    { new: true },
  )
  res.json(n)
})

export default router
