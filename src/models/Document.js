import mongoose from "mongoose"

const documentSchema = new mongoose.Schema(
  {
    fileName: {
      type: String,
      required: true,
    },

    totalChunks: {
      type: Number,
      required: true,
    },

    pineconeIds: [
      {
        type: String,
      },
    ],
  },
  {
    timestamps: true,
  },
)

export default mongoose.model("Document", documentSchema)
