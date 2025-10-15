import jwt from "jsonwebtoken"
import User from "../models/User.js"

export const protect = async (req, res, next) => {
  let token
  if (req.headers.authorization && req.headers.authorization.startsWith("Bearer ")) {
    token = req.headers.authorization.split(" ")[1]
  }
  if (!token) return res.status(401).json({ message: "Not authorized" })

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    const user = await User.findById(decoded.id).populate("role")
    if (!user) return res.status(401).json({ message: "Invalid token" })
    req.user = user
    next()
  } catch (e) {
    return res.status(401).json({ message: "Token failed" })
  }
}

export const requireRole = (...roleNames) => {
  return (req, res, next) => {
    const userRole = req.user?.role?.name
    if (!userRole || !roleNames.includes(userRole)) {
      return res.status(403).json({ message: "Forbidden" })
    }
    next()
  }
}
