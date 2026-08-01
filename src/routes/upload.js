import { Router } from "express"
import upload from "../middleware/multer.js"
import extractPdfText from "../utils/extractPdfText.js"
import cleanPdfText from "../utils/cleanPdfText.js"
import chunkText from "../utils/chunkText.js"
import { generateEmbedding } from "../services/embedding.js"
import { storeVectors } from "../services/vectorStore.js"
import Document from "../models/Document.js"
import { sendProgress } from "./uploadProgress.js"

const router = Router()

router.post("/", upload.single("pdf"), async (req, res) => {
  try {
    console.time("PDF Upload Process")
    const { clientId } = req.body

    // Step 1
    sendProgress(clientId, {
      step: 1,
      progress: 10,
      message: "Extracting PDF...",
    })

    const text = await extractPdfText(req.file.buffer)

    // Step 2
    sendProgress(clientId, {
      step: 2,
      progress: 25,
      message: "Cleaning text...",
    })

    const cleanedText = cleanPdfText(text)

    // Step 3
    sendProgress(clientId, {
      step: 3,
      progress: 40,
      message: "Preparing chunks...",
    })

    const chunks = chunkText(cleanedText)

    const document = await Document.create({
      fileName: req.file.originalname,
      totalChunks: chunks.length,
      pineconeIds: [],
    })

    const vectors = []

    // Step 4
    sendProgress(clientId, {
      step: 4,
      progress: 60,
      message: "Generating embeddings...",
    })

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

    // Step 5
    sendProgress(clientId, {
      step: 5,
      progress: 85,
      message: "Uploading to Pinecone...",
    })

    await storeVectors(vectors)

    document.pineconeIds = vectors.map((vector) => vector.id)

    await document.save()

    // Step 6
    sendProgress(clientId, {
      step: 6,
      progress: 100,
      message: "Completed",
      done: true,
    })

    console.timeEnd("PDF Upload Process")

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
