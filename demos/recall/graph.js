/**
 * Recall Graph — 轻量力导向因果图谱（纯 SVG，无依赖）
 * 节点 = 决策；边 = causes(导致, 红) / related(相关, 灰) / semantic(语义相关, 绿虚线)
 * 隐私：完全本地渲染，不联网。
 *
 * 语义边由调用方（index.html）用 embedding 相似度算出后通过 opts.semEdges 传入，
 * 本模块只负责绘制 + 参与力导向布局，不接触模型。
 */
(function (global) {
  'use strict';

  const W = 720, H = 460;
  let rafId = null;

  function render(svg, decisions, onNodeClick, opts) {
    opts = opts || {};
    const semEdgesIn = opts.semEdges || [];
    if (!svg) return;
    if (rafId) cancelAnimationFrame(rafId);
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    svg.style.width = '100%';
    svg.style.height = 'auto';

    const byId = new Map(decisions.map(d => [d.id, d]));
    const nodes = decisions.map((d, i) => ({
      id: d.id, label: d.title || d.id,
      x: W / 2 + Math.cos(i) * 120 + (Math.random() - 0.5) * 40,
      y: H / 2 + Math.sin(i) * 120 + (Math.random() - 0.5) * 40,
      vx: 0, vy: 0
    }));
    const pos = new Map(nodes.map(n => [n.id, n]));

    // 因果 / 相关边
    const edges = [];
    decisions.forEach(d => {
      (d.causes || []).forEach(t => { if (pos.has(t)) edges.push({ s: d.id, t, type: 'causes' }); });
      (d.related || []).forEach(t => { if (pos.has(t)) edges.push({ s: d.id, t, type: 'related' }); });
    });

    // 语义边（仅保留两端都在图里的）
    const semEdges = semEdgesIn.filter(e => pos.has(e.s) && pos.has(e.t));

    // 物理边：因果/相关 + 语义（语义弹簧更弱，仅做弱牵引）
    const physEdges = edges.concat(semEdges.map(e => ({ s: e.s, t: e.t, type: 'sem' })));

    const SVGNS = 'http://www.w3.org/2000/svg';
    const make = (tag, attrs) => {
      const el = document.createElementNS(SVGNS, tag);
      for (const k in attrs) el.setAttribute(k, attrs[k]);
      return el;
    };

    // defs: arrow marker (仅用于 causes)
    const defs = make('defs', {});
    const marker = make('marker', { id: 'arrow', viewBox: '0 0 10 10', refX: 9, refY: 5, markerWidth: 7, markerHeight: 7, orient: 'auto-start-reverse' });
    marker.appendChild(make('path', { d: 'M0,0 L10,5 L0,10 z', fill: '#e03131' }));
    defs.appendChild(marker);
    svg.appendChild(defs);

    // 先画语义边（在底层），再画因果/相关边
    const semEls = semEdges.map(e => {
      const w = 1 + Math.max(0, e.sim - 0.45) * 7;
      const op = (0.4 + Math.min(0.5, Math.max(0, e.sim - 0.45))).toFixed(2);
      const line = make('line', {
        stroke: '#2f9e44', 'stroke-width': w.toFixed(2),
        'stroke-dasharray': '4 3', opacity: op,
        'marker-end': ''
      });
      svg.appendChild(line);
      return { e, line };
    });

    const edgeEls = edges.map(e => {
      const line = make('line', {
        stroke: e.type === 'causes' ? '#e03131' : '#adb5bd',
        'stroke-width': e.type === 'causes' ? 1.8 : 1.2,
        'marker-end': e.type === 'causes' ? 'url(#arrow)' : ''
      });
      svg.appendChild(line);
      return { e, line };
    });

    const nodeEls = nodes.map(n => {
      const g = make('g', { style: 'cursor:pointer' });
      const c = make('circle', { r: 7, fill: '#3b5bdb', stroke: '#fff', 'stroke-width': 2 });
      const t = make('text', { x: 11, y: 4, 'font-size': 12, fill: '#1f2430' });
      t.textContent = n.label.length > 22 ? n.label.slice(0, 22) + '…' : n.label;
      g.appendChild(c); g.appendChild(t);
      g.addEventListener('click', () => onNodeClick && onNodeClick(n.id));
      svg.appendChild(g);
      return { n, g };
    });

    // 拖拽
    let drag = null;
    svg.addEventListener('mousedown', ev => {
      const pt = clientToSvg(ev);
      drag = nodes.find(n => Math.hypot(n.x - pt.x, n.y - pt.y) < 12) || null;
    });
    svg.addEventListener('mousemove', ev => {
      if (!drag) return;
      const pt = clientToSvg(ev); drag.x = pt.x; drag.y = pt.y; drag.vx = drag.vy = 0;
    });
    window.addEventListener('mouseup', () => { drag = null; });

    function clientToSvg(ev) {
      const r = svg.getBoundingClientRect();
      return { x: (ev.clientX - r.left) / r.width * W, y: (ev.clientY - r.top) / r.height * H };
    }

    function tick() {
      // 斥力
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i], b = nodes[j];
          let dx = a.x - b.x, dy = a.y - b.y;
          let d2 = dx * dx + dy * dy || 0.01;
          const f = 2400 / d2;
          const d = Math.sqrt(d2);
          const fx = f * dx / d, fy = f * dy / d;
          a.vx += fx; a.vy += fy; b.vx -= fx; b.vy -= fy;
        }
      }
      // 弹簧（边）：因果/相关用强弹簧，语义用弱弹簧
      physEdges.forEach(e => {
        const a = pos.get(e.s), b = pos.get(e.t);
        let dx = b.x - a.x, dy = b.y - a.y;
        const d = Math.hypot(dx, dy) || 0.01;
        const k = e.type === 'sem' ? 0.008 : 0.02;
        const f = (d - 110) * k;
        const fx = f * dx / d, fy = f * dy / d;
        a.vx += fx; a.vy += fy; b.vx -= fx; b.vy -= fy;
      });
      // 向心 + 积分
      nodes.forEach(n => {
        n.vx += (W / 2 - n.x) * 0.005;
        n.vy += (H / 2 - n.y) * 0.005;
        n.vx *= 0.85; n.vy *= 0.85;
        n.x += n.vx; n.y += n.vy;
        n.x = Math.max(20, Math.min(W - 20, n.x));
        n.y = Math.max(20, Math.min(H - 20, n.y));
      });
      // 绘制
      edgeEls.forEach(({ e, line }) => {
        const a = pos.get(e.s), b = pos.get(e.t);
        line.setAttribute('x1', a.x); line.setAttribute('y1', a.y);
        line.setAttribute('x2', b.x); line.setAttribute('y2', b.y);
      });
      semEls.forEach(({ e, line }) => {
        const a = pos.get(e.s), b = pos.get(e.t);
        line.setAttribute('x1', a.x); line.setAttribute('y1', a.y);
        line.setAttribute('x2', b.x); line.setAttribute('y2', b.y);
      });
      nodeEls.forEach(({ n, g }) => { g.setAttribute('transform', `translate(${n.x},${n.y})`); });
      rafId = requestAnimationFrame(tick);
    }
    tick();
  }

  global.RecallGraph = { render };
})(window);
