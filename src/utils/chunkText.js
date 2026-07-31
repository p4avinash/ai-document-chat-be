// utility function to create overlapping chunks to keep the context and save token
const chunkText = (text, chunkSize = 200, overlap = 50) => {
  const words = text.split(/\s+/)
  const chunks = []

  for (let i = 0; i < words.length; i += chunkSize - overlap) {
    chunks.push(words.slice(i, i + chunkSize).join(" "))
  }

  return chunks
}

export default chunkText
