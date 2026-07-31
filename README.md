# 📄 AI Document Chat Backend

An AI-powered backend that enables users to upload PDF documents and chat with them using **Retrieval-Augmented Generation (RAG)**.

Instead of sending the entire document to an LLM, the application retrieves only the most relevant document chunks using vector similarity search, providing faster, more accurate, and cost-efficient responses.

---

# 🚀 Features

- 📄 Upload PDF documents
- ✂️ Automatic PDF text extraction
- 🧹 Text cleaning & preprocessing
- 🧩 Intelligent document chunking
- 🧠 Semantic embeddings using Jina AI
- 📦 Vector storage using Pinecone
- 🔍 Semantic similarity search
- 🤖 AI-powered question answering using Groq (Llama 3.3 70B)
- 💾 Document metadata storage with MongoDB
- ⚡ Retrieval-Augmented Generation (RAG) pipeline
- 🎯 Metadata-based document filtering
- 📚 Multi-document architecture
- 🏗 Modular service-based backend architecture

---

# 🧠 Tech Stack

| Category        | Technology                           |
| --------------- | ------------------------------------ |
| Runtime         | Node.js                              |
| Framework       | Express.js                           |
| Database        | MongoDB                              |
| ODM             | Mongoose                             |
| Vector Database | Pinecone                             |
| Embedding Model | Jina Embeddings v3                   |
| LLM             | Groq (Llama 3.3 70B)                 |
| File Upload     | Multer                               |
| PDF Parsing     | pdf-parse                            |
| AI Architecture | Retrieval-Augmented Generation (RAG) |

---

# 🏛 Architecture

```
                Upload PDF
                     │
                     ▼
            Extract PDF Text
                     │
                     ▼
             Text Preprocessing
                     │
                     ▼
              Chunk Document
                     │
                     ▼
        Generate Embeddings (Jina AI)
                     │
                     ▼
      Store Embeddings in Pinecone
                     │
          Store Metadata in MongoDB
────────────────────────────────────────────

             User asks Question
                     │
                     ▼
      Generate Question Embedding
                     │
                     ▼
     Semantic Search in Pinecone
                     │
                     ▼
      Retrieve Relevant Chunks
                     │
                     ▼
          Groq (Llama 3.3 70B)
                     │
                     ▼
             AI Generated Answer
```

---

# 🔄 RAG Pipeline

1. User uploads a PDF.
2. Text is extracted and cleaned.
3. Document is split into overlapping chunks.
4. Each chunk is converted into a semantic embedding using Jina AI.
5. Embeddings are stored in Pinecone.
6. Metadata is stored in MongoDB.
7. User asks a question.
8. Question is converted into an embedding.
9. Pinecone performs semantic similarity search.
10. Top matching chunks are retrieved.
11. Retrieved context is sent to Groq.
12. Groq generates an answer grounded in the retrieved context.

---

# 📁 Project Structure

```
src/
│
├── config/
├── middleware/
├── models/
├── routes/
├── services/
├── utils/
├── app.js
└── server.js
```

---

# 📌 Current Capabilities

- PDF Upload
- Text Extraction
- Document Chunking
- Embedding Generation
- Semantic Vector Search
- RAG-based Question Answering
- MongoDB Metadata Storage
- Pinecone Vector Indexing

---

# 🚧 Planned Improvements

- Conversation History
- Streaming Responses
- Source Citations
- Hybrid Search (Keyword + Semantic)
- Authentication
- Multi-user Workspace
- Document Management
- PDF Deletion with Pinecone Cleanup
- Conversation Memory
- Redis Caching
- Background Processing with BullMQ
- Docker Support
- Unit & Integration Tests

---

# 💡 Why RAG?

Traditional LLMs rely only on their training data.

This project implements **Retrieval-Augmented Generation (RAG)**, where the LLM first retrieves the most relevant information from uploaded documents before generating a response.

Benefits:

- More accurate answers
- Lower hallucination rate
- Works with private documents
- No model fine-tuning required
- Scalable knowledge retrieval

---

# 📜 License

MIT
