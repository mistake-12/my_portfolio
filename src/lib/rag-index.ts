import fs from "fs";
import path from "path";
import { getEmbedding } from "./embedding";

export interface Chunk {
  content: string;
  embedding: number[];
  source: string;
}

const INDEX_PATH = path.join(process.cwd(), "src/data/rag/index.json");

/** 模块级内存缓存，避免每次请求同步读取并解析 1.3MB 索引文件 */
let cachedIndex: Chunk[] | null = null;

/** 把文本切分成小段（按段落，每段最多 500 字），相邻 chunk 重叠 80 字防止关键信息被切断 */
export function chunkText(text: string, source: string): Chunk[] {
  const paragraphs = text.split(/\n\n+/).filter((p) => p.trim().length > 20);
  const chunks: Chunk[] = [];
  let prevTail = "";

  for (const para of paragraphs) {
    const content = prevTail ? prevTail + "\n" + para.trim() : para.trim();
    prevTail = "";

    if (content.length > 500) {
      const sentences = content.split(/[。！？.!?]/);
      let current = "";
      for (const s of sentences) {
        if (current.length + s.length > 500 && current.length > 100) {
          const trimmed = current.trim();
          chunks.push({ content: trimmed, embedding: [], source });
          prevTail = trimmed.slice(-80);
          current = prevTail + s;
        } else {
          current += s + "。";
        }
      }
      if (current.trim().length > 20) {
        chunks.push({ content: current.trim(), embedding: [], source });
      }
    } else {
      chunks.push({ content, embedding: [], source });
    }
  }
  return chunks;
}

/** 读取所有 RAG 资料，切分 chunk，调 embedding API，保存到 JSON */
export async function buildIndex(): Promise<Chunk[]> {
  const ragDir = path.join(process.cwd(), "src/data/rag");
  const files = fs
    .readdirSync(ragDir)
    .filter((f) => f.endsWith(".md") && f !== "index.json");
  const allChunks: Chunk[] = [];

  for (const file of files) {
    const content = fs.readFileSync(path.join(ragDir, file), "utf-8");
    const chunks = chunkText(content, file);
    allChunks.push(...chunks);
  }

  for (let i = 0; i < allChunks.length; i++) {
    try {
      allChunks[i].embedding = await getEmbedding(allChunks[i].content);
    } catch (err) {
      console.error(`[RAG Index] Failed chunk ${i}:`, err);
    }
  }

  fs.writeFileSync(INDEX_PATH, JSON.stringify(allChunks, null, 2), "utf-8");
  cachedIndex = allChunks;

  return allChunks;
}

/** 清除内存缓存（供测试或重建索引后使用） */
export function clearIndexCache(): void {
  cachedIndex = null;
}

/** 加载已有的索引（优先返回模块内存缓存） */
export function loadIndex(): Chunk[] {
  if (cachedIndex !== null) {
    return cachedIndex;
  }
  if (!fs.existsSync(INDEX_PATH)) {
    return [];
  }
  try {
    const parsed = JSON.parse(fs.readFileSync(INDEX_PATH, "utf-8")) as Chunk[];
    cachedIndex = Array.isArray(parsed) ? parsed : [];
    return cachedIndex;
  } catch (err) {
    console.error("[RAG Index] Failed to parse index.json:", err);
    return [];
  }
}

/** 检索结果（含相似度分数） */
export interface SearchResult {
  content: string;
  similarity: number;
  source: string;
}

export interface KeywordHit {
  index: number;
  score: number;
}

/** 对中英文混合文本做分词（中文 bigram + 单字，英文/数字词） */
function tokenize(text: string): string[] {
  const lower = text.toLowerCase();
  const tokens: string[] = [];

  const engTokens = lower.match(/[a-z0-9]+/g) || [];
  tokens.push(...engTokens);

  const cnChars = lower.replace(/[^\u4e00-\u9fff]/g, "");
  for (let i = 0; i < cnChars.length - 1; i++) {
    tokens.push(cnChars.slice(i, i + 2));
  }
  for (const ch of cnChars) {
    tokens.push(ch);
  }

  return tokens.filter((t) => t.length >= 1);
}

interface Bm25ScoredEntry {
  idx: number;
  rawScore: number;
  confidence: number;
}

/** 单一共享 BM25 计算内核（消除重复实现，同时返回原始分与无膨胀置信度） */
function scoreBM25(
  query: string,
  chunks: Chunk[],
  topK: number,
): Bm25ScoredEntry[] {
  const queryTerms = Array.from(new Set(tokenize(query)));
  if (queryTerms.length === 0 || chunks.length === 0) return [];

  const totalDocs = chunks.length;
  const avgLen =
    chunks.reduce((s, c) => s + c.content.length, 0) / Math.max(1, totalDocs);

  const docTermFreqs = chunks.map((chunk) => {
    const freq = new Map<string, number>();
    for (const token of tokenize(chunk.content)) {
      freq.set(token, (freq.get(token) ?? 0) + 1);
    }
    return freq;
  });

  const df = new Map<string, number>();
  for (const term of queryTerms) {
    let count = 0;
    for (const freq of docTermFreqs) {
      if (freq.has(term)) count++;
    }
    df.set(term, count);
  }

  const k1 = 1.5;
  const b = 0.75;
  const scored: Bm25ScoredEntry[] = [];

  for (let idx = 0; idx < chunks.length; idx++) {
    const freq = docTermFreqs[idx];
    const docLen = chunks[idx].content.length;
    let rawScore = 0;

    for (const term of queryTerms) {
      const tf = freq.get(term) ?? 0;
      if (tf === 0) continue;
      const docFreq = df.get(term) ?? 0;
      const idf = Math.log(
        (totalDocs - docFreq + 0.5) / (docFreq + 0.5) + 1,
      );
      const numerator = tf * (k1 + 1);
      const denominator = tf + k1 * (1 - b + b * (docLen / Math.max(1, avgLen)));
      rawScore += idf * (numerator / denominator);
    }

    if (rawScore > 0) {
      // 有界饱和映射 raw/(raw + 4)，不按样本 maxScore 强制拉满到 1.0
      const confidence = rawScore / (rawScore + 4);
      scored.push({ idx, rawScore, confidence });
    }
  }

  scored.sort((a, bEntry) => bEntry.rawScore - a.rawScore);
  return scored.slice(0, topK);
}

/** BM25 简化版关键词检索 */
export function keywordSearch(
  query: string,
  chunks: Chunk[],
  topK = 5,
): SearchResult[] {
  const hits = scoreBM25(query, chunks, topK);
  return hits.map((hit) => ({
    content: chunks[hit.idx].content,
    similarity: hit.confidence,
    source: chunks[hit.idx].source,
  }));
}

/**
 * 混合检索：RRF 融合排序 + 真实相关性校准分数。
 * 不再除以样本 maxScore 导致任意无关查询 top-1 恒等于 1.0，
 * 使上游 MIN_SIMILARITY 阈值能够准确过滤越界问题。
 */
export function hybridSearch(
  queryEmbedding: number[],
  queryText: string,
  chunks: Chunk[],
  topK = 5,
  vectorWeight = 0.6,
): SearchResult[] {
  if (chunks.length === 0) return [];
  const k = 60;
  const maxPossibleRrf = 1 / (k + 1);

  // 1) 向量检索原始余弦分数
  const cosineByIdx = new Map<number, number>();
  const vecScored = chunks.map((chunk, i) => {
    const sim = Math.max(0, cosineSimilarity(queryEmbedding, chunk.embedding));
    cosineByIdx.set(i, sim);
    return { idx: i, similarity: sim };
  });
  vecScored.sort((a, b) => b.similarity - a.similarity);
  const vectorTop = vecScored.slice(0, topK * 2);

  // 2) BM25 关键词检索
  const kwTop = scoreBM25(queryText, chunks, topK * 2);
  const kwConfidenceByIdx = new Map<number, number>();
  for (const hit of kwTop) {
    kwConfidenceByIdx.set(hit.idx, hit.confidence);
  }

  // 3) RRF 排名融合（相对理论上限归一化，避免将弱匹配膨胀至 1.0）
  const rrfScores = new Map<number, number>();
  vectorTop.forEach((r, rank) => {
    if (r.similarity <= 0) return;
    rrfScores.set(
      r.idx,
      (rrfScores.get(r.idx) ?? 0) + vectorWeight / (k + rank + 1),
    );
  });
  kwTop.forEach((r, rank) => {
    rrfScores.set(
      r.idx,
      (rrfScores.get(r.idx) ?? 0) + (1 - vectorWeight) / (k + rank + 1),
    );
  });

  if (rrfScores.size === 0) return [];

  const fused: Array<SearchResult & { rankScore: number }> = [];
  rrfScores.forEach((rrf, idx) => {
    const cosSim = cosineByIdx.get(idx) ?? 0;
    const kwConf = kwConfidenceByIdx.get(idx) ?? 0;
    const rrfNorm = Math.min(1, rrf / maxPossibleRrf);

    // 真实相关性 = max(纯语义余弦, 语义+词法加权)，再乘以温和的 RRF 共识系数 [0.75, 1.0]
    const blendedRaw = vectorWeight * cosSim + (1 - vectorWeight) * kwConf;
    const rawSignal = Math.max(cosSim, blendedRaw);
    const calibratedSimilarity = Math.max(
      0,
      Math.min(1, rawSignal * (0.75 + 0.25 * rrfNorm)),
    );

    fused.push({
      content: chunks[idx].content,
      similarity: calibratedSimilarity,
      source: chunks[idx].source,
      rankScore: calibratedSimilarity * 0.65 + rrfNorm * rawSignal * 0.35,
    });
  });

  fused.sort((a, b) => b.rankScore - a.rankScore);
  return fused.slice(0, topK).map(({ content, similarity, source }) => ({
    content,
    similarity,
    source,
  }));
}

/** 用问题向量检索最相关的 top-K chunks（余弦相似度） */
export function searchChunks(
  queryEmbedding: number[],
  chunks: Chunk[],
  topK = 5,
): Chunk[] {
  const results = chunks.map((chunk) => ({
    chunk,
    similarity: cosineSimilarity(queryEmbedding, chunk.embedding),
  }));

  results.sort((a, b) => b.similarity - a.similarity);
  return results.slice(0, topK).map((r) => r.chunk);
}

/** 用问题向量检索最相关的 top-K chunks，并返回相似度分数 */
export function searchChunksWithScores(
  queryEmbedding: number[],
  chunks: Chunk[],
  topK = 5,
): SearchResult[] {
  const results = chunks.map((chunk) => ({
    content: chunk.content,
    similarity: cosineSimilarity(queryEmbedding, chunk.embedding),
    source: chunk.source,
  }));

  results.sort((a, b) => b.similarity - a.similarity);
  return results.slice(0, topK);
}

function cosineSimilarity(a: number[], b: number[]): number {
  const len = Math.min(a.length, b.length);
  if (len === 0) return 0;
  let dot = 0;
  let normA = 0;
  let normB = 0;
  for (let i = 0; i < len; i++) {
    dot += a[i] * b[i];
    normA += a[i] * a[i];
    normB += b[i] * b[i];
  }
  const denom = Math.sqrt(normA) * Math.sqrt(normB);
  if (!Number.isFinite(denom) || denom === 0) return 0;
  return dot / denom;
}
