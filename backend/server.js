import http from "http"
import express from "express"
import cors from "cors"
import morgan from "morgan"
import { Server as SocketIOServer } from "socket.io"
import dotenv from "dotenv"
import { connectDB } from "./config/db.js"
import session from "express-session"
import { errorHandler, notFound } from "./middleware/errorHandler.js"

// Routes
import authRoutes from "./routes/auth.routes.js"
import userRoutes from "./routes/user.routes.js"
import categoryRoutes from "./routes/category.routes.js"
import sneakerRoutes from "./routes/sneaker.routes.js"
import auctionRoutes from "./routes/auction.routes.js"
import bidRoutes from "./routes/bid.routes.js"
import watchlistRoutes from "./routes/watchlist.routes.js"
import reviewRoutes from "./routes/review.routes.js"
import orderRoutes from "./routes/order.routes.js"
import paymentRoutes from "./routes/payment.routes.js"
import path from "path";
import notificationRoutes from "./routes/notification.routes.js"

// Models

import Role from "./models/Role.js"
import User from "./models/User.js"
import bcrypt from "bcryptjs"

dotenv.config()
const app = express()
const server = http.createServer(app)

// Socket.io setup
const io = new SocketIOServer(server, {
  cors: {
    origin: process.env.CLIENT_ORIGIN || "http://localhost:5173",
    methods: ["GET", "POST"],
    credentials: true,
  },
})

io.on("connection", (socket) => {
  socket.on("join-auction", (auctionId) => {
    socket.join(`auction:${auctionId}`)
  })
  socket.on("leave-auction", (auctionId) => {
    socket.leave(`auction:${auctionId}`)
  })
})

export const emitBidUpdate = (auctionId, payload) => {
  io.to(`auction:${auctionId}`).emit("bid-update", payload)
}

// Middleware
app.use(cors({ origin: process.env.CLIENT_ORIGIN || "http://localhost:5173", credentials: true }))
app.use(express.json())
app.use(morgan("dev"))

// API routes
app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));
app.get("/", (req, res) => res.send("Sneaker Bid API running"))
app.use("/api/auth", authRoutes)
app.use("/api/users", userRoutes)
app.use("/api/categories", categoryRoutes)
app.use("/api/sneakers", sneakerRoutes)
app.use("/api/auctions", auctionRoutes)
app.use("/api/bids", bidRoutes)
app.use("/api/watchlist", watchlistRoutes)
app.use("/api/reviews", reviewRoutes)
app.use("/api/orders", orderRoutes)
app.use("/api/payments", paymentRoutes)
app.use("/api/notifications", notificationRoutes)

// Error handling
app.use(notFound)
app.use(errorHandler)

const PORT = 8000

app.use(
  session({
    secret: process.env.SESSION_SECRET || "supersecret123",
    resave: false,
    saveUninitialized: true,
    cookie: { maxAge: 10 * 60 * 1000 }, // 10 min
  })
);

// Seed function
const seedRolesAndAdmin = async () => {
  const existingRoles = await Role.find({})
  if (existingRoles.length === 0) {
    await Role.insertMany([
      { name: "admin", description: "Platform administrator" },
      { name: "seller", description: "Sneaker seller" },
      { name: "buyer", description: "Sneaker buyer/bidder" },
    ])
    console.log("Roles seeded")
  }

  const adminExists = await User.findOne({ username: "admin" })
  if (!adminExists) {
    const adminRole = await Role.findOne({ name: "admin" })
    const hash = await bcrypt.hash("Admin@123", 10)
    await User.create({
      username: "admin",
      email: "admin@example.com",
      password: hash,
      firstName: "Super",
      lastName: "Admin",
      role: adminRole._id,
      status: "Active",
      isVerified: true,
    })
    console.log("Admin user created: admin / Admin@123")
  }
}

// Connect DB, seed roles/admin, then start server
connectDB().then(async () => {
  await seedRolesAndAdmin()
  server.listen(PORT, () => console.log(`API on http://localhost:${PORT}`))
})
