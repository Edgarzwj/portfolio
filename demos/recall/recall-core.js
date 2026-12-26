/**
 * Recall Core — 离线召回引擎（纯函数，无 DOM 依赖，浏览器与 Node 通用）
 *
 * 设计原则（对齐 deaify 的"声称有效必须有测试"）：
 *   - 不依赖任何外部 API / 模型，全部在本地完成（隐私护城河）。
 *   - 核心算法抽成可测试模块，tests/recall.test.js 验证排序正确。
 *   - 中英文混合分词：拉丁词 + 中文 bigram。
 *
 * 召回打分 = 0.72 * TF-IDF 余弦(文本相似) + 0.22 * 标签重叠(Jaccard) + 0.06 * 项目命中
 */
(function (global) {
  'use strict';

  const STOP = new Set(
    '的 了 在 是 和 与 对 个 我 你 他 它 我们 他们 这 那 一个 如何 为什么 因为 所以 但 而 并且 或者 如果 就 也 都 不 没 有 把 被 让 给 怎么 哪些 什么 哪个 the a an of to and or but if then we you they this that is are was were be been it for on in at by from with as'.split(' ')
  );

  function tokenize(text) {
    if (!text) return [];
    const lower = String(text).toLowerCase();
    const tokens = [];
    const latin = lower.match(/[a-z0-9]+/g) || [];
    latin.forEach(w => { if (w.length > 1 && !STOP.has(w)) tokens.push(w); });
    const cjk = lower.match(/[一-龥]+/g) || [];
    cjk.forEach(seg => {
      if (seg.length === 1) { if (!STOP.has(seg)) tokens.push(seg); }
      else for (let i = 0; i < seg.length - 1; i++) tokens.push(seg.slice(i, i + 2));
    });
    return tokens;
  }

  function docText(d) {
    return [
      d.title || '',
      d.project || '',
      d.context || '',
      d.rationale || '',
      d.consequences || '',
      (d.options || []).map(o => o.text || '').join(' '),
      (d.tags || []).join(' ')
    ].join(' ');
  }

  function buildCorpus(decisions) {
    const N = decisions.length || 1;
    const df = {};
    const docs = decisions.map(d => {
      const t = tokenize(docText(d));
      const tf = {};
      t.forEach(w => { tf[w] = (tf[w] || 0) + 1; });
      Object.keys(tf).forEach(w => { df[w] = (df[w] || 0) + 1; });
      return tf;
    });
    return { docs, df, N };
  }

  function tfidfVec(tf, df, N) {
    const vec = {};
    const len = Object.values(tf).reduce((a, b) => a + b, 0) || 1;
    for (const w in tf) {
      const idf = Math.log((N + 1) / (df[w] + 1)) + 1;
      vec[w] = (tf[w] / len) * idf;
    }
    return vec;
  }

  function cosine(a, b) {
    let dot = 0, na = 0, nb = 0;
    for (const k in a) na += a[k] * a[k];
    for (const k in b) nb += b[k] * b[k];
    const small = na < nb ? a : b, large = na < nb ? b : a;
    for (const k in small) if (large[k]) dot += small[k] * large[k];
    if (!na || !nb) return 0;
    return dot / (Math.sqrt(na) * Math.sqrt(nb));
  }

  /**
   * 召回：返回与 query 最相关的决策，按 score 降序。
   * @param {string} query 当前处境描述
   * @param {Array} decisions 决策数组
   * @returns {Array<{d:object, score:number, cos:number, tagJ:number}>}
   */
  function recall(query, decisions) {
    if (!decisions || !decisions.length) return [];
    const { docs, df, N } = buildCorpus(decisions);
    const qVec = tfidfVec(tokenize(query), df, N);
    const docVecs = docs.map(tf => tfidfVec(tf, df, N));
    const qTokens = new Set(tokenize(query));
    const results = decisions.map((d, i) => {
      const cos = cosine(qVec, docVecs[i]);
      const dTags = new Set(d.tags || []);
      let overlap = 0;
      qTokens.forEach(t => { if (dTags.has(t)) overlap++; });
      const tagJ = dTags.size ? overlap / dTags.size : 0;
      const projMatch = (d.project && query.toLowerCase().includes(String(d.project).toLowerCase())) ? 1 : 0;
      const score = 0.72 * cos + 0.22 * tagJ + 0.06 * projMatch;
      return { d, score, cos, tagJ };
    });
    return results.filter(r => r.score > 0.02).sort((a, b) => b.score - a.score).slice(0, 8);
  }

  function cosineArr(a, b) {
    let dot = 0, na = 0, nb = 0;
    const n = Math.min(a.length, b.length);
    for (let i = 0; i < n; i++) { dot += a[i] * b[i]; na += a[i] * a[i]; nb += b[i] * b[i]; }
    if (!na || !nb) return 0;
    return dot / (Math.sqrt(na) * Math.sqrt(nb));
  }

  /**
   * 语义边：基于归一化 embedding 向量的两两余弦相似度，挑出高于阈值的关联。
   * 纯函数、可测试；不依赖浏览器 / 模型，向量由调用方提供（graph 视图用 embedding 生成）。
   * @param {Array<number[]|Float32Array>} vectors 与 ids 对齐的向量
   * @param {Array<string>} ids
   * @param {{threshold?:number, maxPerNode?:number}} [opts]
   * @returns {Array<{s:string,t:string,sim:number}>}
   */
  function buildSemanticEdges(vectors, ids, opts) {
    opts = opts || {};
    const threshold = (opts.threshold != null) ? opts.threshold : 0.45;
    const maxPerNode = (opts.maxPerNode != null) ? opts.maxPerNode : 4;
    const edges = [];
    const perNode = new Map();
    for (let i = 0; i < vectors.length; i++) {
      for (let j = i + 1; j < vectors.length; j++) {
        const sim = cosineArr(vectors[i], vectors[j]);
        if (sim >= threshold) edges.push({ s: ids[i], t: ids[j], sim: +sim.toFixed(4) });
      }
    }
    edges.sort((a, b) => b.sim - a.sim);
    const out = [];
    for (const e of edges) {
      const cs = perNode.get(e.s) || 0, ct = perNode.get(e.t) || 0;
      if (cs >= maxPerNode || ct >= maxPerNode) continue;
      out.push(e); perNode.set(e.s, cs + 1); perNode.set(e.t, ct + 1);
    }
    return out;
  }

  const API = { STOP, tokenize, docText, buildCorpus, tfidfVec, cosine, cosineArr, buildSemanticEdges, recall };

  if (typeof module !== 'undefined' && module.exports) module.exports = API;
  global.RecallCore = API;
})(typeof window !== 'undefined' ? window : globalThis);
