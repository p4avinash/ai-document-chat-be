import { Router } from "express"
import groq from "../config/groq.js"
import { generateEmbedding } from "../services/embedding.js"
import { searchVectors } from "../services/vectorStore.js"

const router = Router()

// endpoint to chat with grok
router.post("/", async (req, res) => {
  try {
    const { message, documentId } = req.body

    // Question embedding
    const questionEmbedding = await generateEmbedding(message)

    // Search in Pinecone
    const matches = await searchVectors(questionEmbedding, documentId)

    // Context
    const context = matches.map((match) => match.metadata.text).join("\n\n")

    // Grok
    const completion = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [
        {
          role: "system",
          content: `
You are an AI assistant that answers questions only using the provided document context.

Rules:
- Answer only from the context.
- Do not make up information.
- If the answer is not present, reply:
  "I couldn't find that information in the uploaded document."

Context:
${context}
      `,
        },
        {
          role: "user",
          content: message,
        },
      ],
    })

    res.json({
      answer: completion.choices[0].message.content,
    })
  } catch (err) {
    console.log(err)

    res.status(500).json({
      error: err.message,
    })
  }
})

export default router
