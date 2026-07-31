// utility function to clean the dirty pdf which is extracted
const cleanPdfText = (text) => {
  return text
    .replace(/\r/g, "")
    .replace(/\n{2,}/g, "\n")
    .trim()
}

export default cleanPdfText
