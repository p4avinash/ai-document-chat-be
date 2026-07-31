import express from "express"
import chatRoutes from "./routes/chat.js"
import uploadRoutes from "./routes/upload.js"

const app = express()
app.use(express.json())

// routes
app.use("/api/chat", chatRoutes)
app.use("/api/upload", uploadRoutes)

app.get("/", (_, res) => {
  res.json({
    message: "Server Running 🚀",
  })
})

export default app
