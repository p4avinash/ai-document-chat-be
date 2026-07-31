import jina from "../config/jina.js"

export const generateEmbedding = async (text) => {
  try {
    const response = await jina.embeddings.create({
      model: "jina-embeddings-v3",
      input: text,
    })

    return response.data[0].embedding
  } catch (error) {
    console.error("Embedding Error:", error.message)
    throw error
  }
}
