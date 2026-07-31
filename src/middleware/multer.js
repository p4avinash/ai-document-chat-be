import multer from "multer"

const storage = multer.memoryStorage()

// middleware -> to upload pdf & implement logic to limit pdf size to 10 MB only
const upload = multer({
  storage,
  limits: {
    fileSize: 10 * 1024 * 1024, // 10 MB
  },
})

export default upload
