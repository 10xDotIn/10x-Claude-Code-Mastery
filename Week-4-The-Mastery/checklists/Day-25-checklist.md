# Day 25 Checklist: "Infinite Memory" -- RAG: Retrieval Augmented Generation

## Week 4: The Mastery | 10x Claude Code Mastery by 10x.in

---

### Pre-Requisites
- [ ] Day 24 completed (SDK and subagents understood)
- [ ] Python environment with pip access
- [ ] Claude Code session ready

---

### Daily Checklist

- [ ] **Documents chunked and embedded successfully**
  - 3 knowledge base documents created in knowledge-base/ folder (SMART goals, motivation techniques, coaching responses)
  - rag_pipeline.py chunks each document into sentence-based pieces with overlap
  - Each chunk has: text content, source file name, chunk index, and metadata (category, date_added, word_count)
  - Embeddings created for all chunks (using sentence_transformers, sklearn TF-IDF, or simple bag-of-words)

- [ ] **Vector search returns relevant chunks for queries**
  - Searching "How do I set better goals?" retrieves chunks primarily from smart-goals.md
  - Searching "staying motivated" retrieves chunks primarily from motivation-techniques.md
  - Top 3 results for each query are demonstrably relevant to the question
  - Similarity scores are higher for relevant chunks than irrelevant ones

- [ ] **Metadata filtering works correctly**
  - filtered_search with {"category": "motivation"} returns only chunks from motivation documents
  - Filtered search produces more focused results than unfiltered search for the same query
  - Each chunk's metadata (category, source, date) is accessible in search results

- [ ] **Claude generates accurate answers using retrieved context**
  - coach_knowledge.py produces coaching prompts that include retrieved knowledge base excerpts
  - 5 coaching queries tested with relevant context retrieved for each
  - Out-of-scope query ("What is the weather?") shows low relevance scores and system acknowledges lack of relevant knowledge
  - coach_knowledge_output.md saved with all query results

---

### Files Created Today
- [ ] `knowledge-base/smart-goals.md` -- SMART goals methodology (~500 words)
- [ ] `knowledge-base/motivation-techniques.md` -- Motivation strategies (~500 words)
- [ ] `knowledge-base/coaching-responses.md` -- Coaching conversation playbook (~500 words)
- [ ] `rag_pipeline.py` -- Complete RAG pipeline (chunk, embed, store, search, filtered_search, generate)
- [ ] `coach_knowledge.py` -- Interactive coaching tool using RAG
- [ ] `coach_knowledge_output.md` -- Saved results for all test queries

---

### Concepts Verified
- [ ] Can explain RAG: Retrieval Augmented Generation (search your data, add to context, generate answer)
- [ ] Understands chunking strategies (fixed size, sentence-based, paragraph-based, overlap)
- [ ] Can explain optimal chunk size trade-offs (small = precise but loses context, large = rich context but less precise, sweet spot = 3-5 sentences with overlap)
- [ ] Can explain embeddings (numbers representing meaning, similar meaning = similar numbers)
- [ ] Knows the difference between BM25 lexical search and semantic search
- [ ] Can explain hybrid search (BM25 + semantic combined with reranking)
- [ ] Understands metadata filtering (narrow search space before running similarity search)
- [ ] Understands why retrieval quality matters more than model quality for RAG
- [ ] Can identify when RAG does not have relevant knowledge (low similarity scores)
- [ ] Knows common RAG failure modes: irrelevant retrieval, missing knowledge, stale data, hallucination despite context, token overflow
