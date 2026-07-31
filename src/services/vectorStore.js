import pinecone from "../config/pinecone.js"

const index = pinecone.index("pdf-chat")

export const storeVectors = async (vectors) => {
  await index.upsert({
    records: vectors,
  })
}

// search embeddings with the pdf id
export const searchVectors = async (embedding, documentId) => {
  const result = await index.query({
    vector: embedding,
    topK: 5,
    includeMetadata: true,
    filter: {
      documentId: {
        $eq: documentId,
      },
    },
  })

  return result.matches
}
