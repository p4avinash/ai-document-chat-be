import { Router } from "express"
import upload from "../middleware/multer.js"
import extractPdfText from "../utils/extractPdfText.js"
import cleanPdfText from "../utils/cleanPdfText.js"
import chunkText from "../utils/chunkText.js"
import { generateEmbedding } from "../services/embedding.js"
import { storeVectors } from "../services/vectorStore.js"
import Document from "../models/Document.js"

const router = Router()

router.post("/", upload.single("pdf"), async (req, res) => {
  try {
    const text = await extractPdfText(req.file.buffer)
    const cleanedText = cleanPdfText(text)
    const chunks = chunkText(cleanedText)

    const document = await Document.create({
      fileName: req.file.originalname,
      totalChunks: chunks.length,
      pineconeIds: [],
    })

    const vectors = []

    for (let i = 0; i < chunks.length; i++) {
      const embedding = await generateEmbedding(chunks[i])

      vectors.push({
        id: `${document._id}-chunk-${i}`,
        values: embedding,
        metadata: {
          text: chunks[i],
          documentId: document._id.toString(),
        },
      })
    }

    await storeVectors(vectors)

    document.pineconeIds = vectors.map((vector) => vector.id)

    await document.save()

    res.json({
      success: true,
      document,
    })
  } catch (error) {
    console.error(error)

    res.status(500).json({
      success: false,
      message: error.message,
    })
  }
})

export default router
