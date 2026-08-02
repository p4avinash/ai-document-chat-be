import cors from "cors"
import express from "express"
import chatRoutes from "./routes/chat.js"
import uploadRoutes from "./routes/upload.js"
import uploadProgressRoutes from "./routes/uploadProgress.js"

const app = express()

const allowedOrigins = [
  "http://localhost:5173",
  process.env.FRONTEND_URL,
].filter(Boolean)

app.use(
  cors({
    origin: allowedOrigins,
    credentials: true,
  }),
)
app.use(express.json())

// routes
app.use("/api/chat", chatRoutes)
app.use("/api/upload", uploadRoutes)
app.use("/api/upload-progress", uploadProgressRoutes)

app.get("/", (_, res) => {
  res.json({
    message: "Server Running 🚀",
  })
})

export default app
