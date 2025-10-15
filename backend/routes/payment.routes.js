import { Router } from "express"
import Payment from "../models/Payment.js"
import { protect } from "../middleware/auth.js"
const router = Router()

router.post("/", protect, async (req, res) => {
  const payment = await Payment.create({ ...req.body, status: "Completed", paymentDate: new Date() })
  res.status(201).json(payment)
})

export default router
