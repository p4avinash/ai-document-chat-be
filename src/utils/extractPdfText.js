import pdf from "pdf-parse-new"

// utility function to extract text from the uploaded pdf
const extractPdfText = async (buffer) => {
  const data = await pdf(buffer)
  return data.text
}

export default extractPdfText
