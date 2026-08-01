import { Router } from "express"

const router = Router()

const clients = new Map()

router.get("/:uploadId", (req, res) => {
  const { uploadId } = req.params

  res.setHeader("Content-Type", "text/event-stream")
  res.setHeader("Cache-Control", "no-cache")
  res.setHeader("Connection", "keep-alive")

  res.flushHeaders()

  clients.set(uploadId, res)

  req.on("close", () => {
    clients.delete(uploadId)
  })
})

export const sendProgress = (uploadId, data) => {
  const client = clients.get(uploadId)

  if (!client) return

  client.write(`data: ${JSON.stringify(data)}\n\n`)
}

export default router
