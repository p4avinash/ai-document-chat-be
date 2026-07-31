import { Router } from "express"
import groq from "../config/groq.js"

const router = Router()

// endpoint to chat with grok
router.post("/", async (req, res) => {
  const { message } = req.body

  const completion = await groq.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    messages: [
      {
        role: "user",
        content: message,
      },
    ],
  })

  res.json({
    response: completion?.choices[0]?.message?.content,
  })
})

export default router
