import { Router } from "express"
import Order from "../models/Order.js"
import { protect } from "../middleware/auth.js"
const router = Router()

router.get("/", protect, async (req, res) => {
  const orders = await Order.find({ $or: [{ buyer: req.user._id }, { seller: req.user._id }] })
  res.json(orders)
})

export default router
