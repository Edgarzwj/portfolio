/**
 * Recall Embedding — 真实多语言 embedding 召回（跨语言）
 *
 * 隐私护城河仍在：模型在浏览器内用 WASM 本地推理，你的决策文本**绝不上传**。
 * 只有公开的模型权重从 CDN 拉取（非敏感）。若离线 / CDN 不可用，自动回退 TF-IDF。
 *
 * 模型：Xenova/paraphrase-multilingual-MiniLM-L12-v2（384 维，支持中英等多语言）
 * 加载方式：transformers.js（CDN ESM，lazy import）
 */
(function (global) {
  'use strict';

  const MODEL = 'Xenova/paraphrase-multilingual-MiniLM-L12-v2';
  const CDN = 'https://cdn.jsdelivr.net/npm/@xenova/transformers@2.6.0';
  const CACHE_KEY = 'recall.emb.v1';

  const state = {
    status: 'idle',        // idle | loading | ready | unavailable
    useEmbeddings: false,  // 用户开关
    extractor: null,
    cache: loadCache()
  };

  function loadCache() {
    try { return JSON.parse(localStorage.getItem(CACHE_KEY)) || {}; }
    catch { return {}; }
  }
  function saveCache() {
    try { localStorage.setItem(CACHE_KEY, JSON.stringify(state.cache)); } catch {}
  }
  function hash(s) {
    let h = 2166136261;
    for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return 'h' + (h >>> 0).toString(36);
  }

  function cosine(a, b) {
    let dot = 0;
    for (let i = 0; i < a.length; i++) dot += a[i] * b[i];
    return dot; // 已归一化 → 点积即余弦
  }

  async function ensure() {
    if (state.extractor) return state.extractor;
    if (state.status === 'loading') return null;
    if (state.status === 'unavailable') return null;
    state.status = 'loading';
    try {
      const mod = await import(/* @vite-ignore */ CDN);
      const { pipeline, env } = mod;
      env.allowLocalModels = false;
      state.extractor = await pipeline('feature-extraction', MODEL);
      state.status = 'ready';
      return state.extractor;
    } catch (e) {
      console.warn('[Recall] embedding 模型加载失败，回退 TF-IDF：', e.message);
      state.status = 'unavailable';
      return null;
    }
  }

  async function embed(text) {
    const key = hash(text || '');
    if (state.cache[key]) return Float32Array.from(state.cache[key]);
    const ex = await ensure();
    if (!ex) return null;
    const out = await ex(text || '', { pooling: 'mean', normalize: true });
    const vec = Array.from(out.data);
    state.cache[key] = vec;
    saveCache();
    return Float32Array.from(vec);
  }

  /** 异步召回：embedding 就绪且开启时用 embedding，否则回退 RecallCore */
  async function recallAsync(query, decisions) {
    if (state.useEmbeddings && state.status === 'ready' && state.extractor) {
      const qv = await embed(query);
      if (qv) {
        const scored = [];
        for (const d of decisions) {
          const dv = await embed(RecallCore.docText(d));
          if (!dv) continue;
          const score = cosine(qv, dv);
          scored.push({ d, score, cos: score, tagJ: 0 });
        }
        scored.sort((a, b) => b.score - a.score);
        return scored.filter(r => r.score > 0.2).slice(0, 8);
      }
    }
    // 回退
    return RecallCore.recall(query, decisions);
  }

  global.RecallEmbedding = {
    state,
    ensure,
    embed,
    recallAsync,
    setEnabled(v) { state.useEmbeddings = v; },
    isAvailable() { return state.status === 'ready'; }
  };
})(window);
