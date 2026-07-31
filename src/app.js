import express from "express"
import chatRoutes from "./routes/chat.js"

const app = express()

app.use(express.json())

app.use("/api/chat", chatRoutes)

app.get("/", (_, res) => {
  res.json({
    message: "Server Running 🚀",
  })
})

export default app
