import { Router } from "express"
import upload from "../middleware/multer.js"
import extractPdfText from "../utils/extractPdfText.js"
import cleanPdfText from "../utils/cleanPdfText.js"
import chunkText from "../utils/chunkText.js"

const router = Router()

// endpoint to upload pdf using multer (upload)
router.post("/", upload.single("pdf"), async (req, res) => {
  const text = await extractPdfText(req.file.buffer)
  const cleanedText = cleanPdfText(text)
  const chunks = chunkText(cleanedText)

  res.json({
    success: true,
    cleanedText,
  })
})

export default router
