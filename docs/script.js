(function () {
  "use strict";

  const DATA = window.AIE_BENCH_LEADERBOARD;
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

  const GROUPS = [
    { key: "overall" },
    { key: "bothEasy" },
    { key: "reasonHard" },
    { key: "execHard" },
    { key: "bothHard" },
  ];
  const METRICS = [
    { key: "sr", label: "SR", decimals: 1 },
    { key: "cp", label: "CP", decimals: 3 },
  ];
  const SORT_KEYS = GROUPS.flatMap(group => METRICS.map(metric => `${group.key}_${metric.key}`));
  const SORT_FALLBACK = "overall_sr";
  const LIMIT = 10;
  const METHODS = (DATA && Array.isArray(DATA.methods)) ? DATA.methods : [];

  const ICONS = {
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    close: '<path d="M6 6l12 12M18 6L6 18"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2"/>',
    arrowDown: '<path d="M12 5v14M6 13l6 6 6-6"/>',
    arrowUp: '<path d="M12 19V5M6 11l6-6 6 6"/>',
    sort: '<path d="M8 9l4-4 4 4M8 15l4 4 4-4"/>',
    zoomIn: '<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2M8.5 11h5M11 8.5v5"/>',
    zoomOut: '<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2M8.5 11h5"/>',
  };
  function icon(name, cls = "") {
    return `<svg${cls ? ` class="${cls}"` : ""} viewBox="0 0 24 24" aria-hidden="true">${ICONS[name]}</svg>`;
  }

  const TEXT = {
    en: {
      docTitle: "AIE-Bench: A Difficulty-Graded Benchmark for Agentic Image Editing",
      skip: "Skip to content",
      menu: "Open navigation",
      menuClose: "Close navigation",
      title: '<span class="cover-name">AIE-Bench</span><span class="sr-only">: </span><span class="cover-subtitle">A Difficulty-Graded Benchmark for <span class="cover-subject">Agentic Image Editing</span></span>',
      coverTagline: "Benchmarking agentic image editing along reasoning and execution difficulty!",
      github: "GitHub",
      data: "Data",
      footer: "The Hong Kong Polytechnic University · OPPO Research Institute",
      backTop: "Back to top",
      nav: { overview: "Overview", leaderboard: "Leaderboard" },
      affiliation: {
        polyu: "The Hong Kong Polytechnic University",
        oppo: "OPPO Research Institute",
      },
      cover: {
        updatedLabel: "Last updated:",
        updated: "December 29, 2026",
        updatedNotice: "27 evaluated methods on the leaderboard.",
      },
      overview: {
        title: "Overview",
        note: "One benchmark, two difficulty dimensions",
        intro: "Agentic image editing (AIE) systems have emerged as a strong alternative to single-turn editing models, yet existing benchmarks only report scores over a flat task taxonomy and do not probe the intrinsic behaviors of AIE systems. <strong>AIE-Bench</strong> fills this gap with 1,000 editing samples across 31 edit types, organized along two dimensions that are central to AIE: <strong>reasoning difficulty</strong> (how direct the intent is and how much inference the instruction requires) and <strong>execution difficulty</strong> (scene complexity, number of sub-tasks, and extent of required modifications). The two dimensions yield four difficulty groups: both-easy, reasoning-hard, execution-hard, and both-hard. Each sample is specified by content-specific atomic rubrics that guide MLLM judgment, giving robust evaluation on hard samples. We further present <strong>AIE-Router</strong>, a routing-based AIE system that adaptively allocates effort across editing tasks. Across 20 evaluated image editing methods, agentic methods deliver conspicuous gains on reasoning-intensive cases while modest gains on execution-hard ones, and AIE-Router shows strong editing capability with better efficiency.",
        figure: "Figure 1.",
        caption: "Overview of AIE-Bench and model performance on it. Samples are grouped by reasoning difficulty and execution difficulty; the bottom-right ranks all evaluated methods by their overall editing success rate (SR).",
        enlarge: "Enlarge figure",
        teaserAlt: "Overview of AIE-Bench: sample edits grouped by reasoning difficulty and execution difficulty, with a ranking of evaluated methods by overall editing success rate.",
      },
      leaderboard: {
        title: "Leaderboard",
        note: "27 evaluated methods · 4 difficulty groups",
        updated: 'As of <time datetime="2026-12-29">December 29, 2026</time>',
        intro: "Every evaluated method on the four difficulty groups and overall. Click a column header to sort, filter or search to narrow the table, and click a bar in the index to jump to its row.",
        indexTitle: "AIE-Bench Leaderboard Index",
        indexSub: "27 methods · higher is better",
        indexSr: "Overall SR (%)",
        indexSrSub: "Editing success rate",
        indexCp: "Overall CP",
        indexCpSub: "Content preservation",
        indexJump: "Jump to {name} in the leaderboard",
        boardTitle: "All evaluated methods",
        boardMeta: "27 methods · SR (%) and CP, higher is better",
        boardDescription: "SR and CP for the four difficulty groups and overall. Filter by method type or type a name to find a method; click any column header to sort.",
        all: "All",
        proprietary: "Proprietary",
        open: "Open source",
        search: "Search methods",
        filterLabel: "Method type",
        defaultRanking: "Top 10 by Overall SR",
        evaluationDetailsLabel: "Evaluation details",
        evaluationDetails: "<strong>SR</strong> (success rate, %) is the share of editing samples that satisfy the instruction and reach sufficient image quality, computed from the rubric-based instruction-following (IF) and image-quality (IQ) scores. <strong>CP</strong> (content preservation) combines PSNR and SSIM on the unedited region of local edits and is not applicable to global edits. <strong>Overall</strong> aggregates the four difficulty groups for both SR and CP (Both-Easy 30%, Reason-Hard 25%, Exec-Hard 25%, Both-Hard 20%). Higher is better for all columns.",
        method: "Method",
        rank: "Rank",
        results: "results",
        sorted: "Sorted by",
        sort: "Sort",
        showMore: "Show all {n} methods",
        showLess: "Show fewer methods",
        noResults: "No methods match the current filter.",
        groups: { overall: "Overall", bothEasy: "Both-Easy", reasonHard: "Reason-Hard", execHard: "Exec-Hard", bothHard: "Both-Hard" },
        groupNotes: {
          overall: "Aggregated over the four difficulty groups (Both-Easy 30%, Reason-Hard 25%, Exec-Hard 25%, Both-Hard 20%).",
          bothEasy: "Basic editing: direct intent and simple scene.",
          reasonHard: "Implicit intent that requires spatial, temporal, physical, causal, or knowledge-based reasoning.",
          execHard: "Complex scene, detailed requirements, or multiple edits.",
          bothHard: "Reasoning-intensive and execution-hard at the same time.",
        },
      },
      dialog: {
        title: "Figure 1 · Overview of AIE-Bench",
        close: "Close image",
        original: "Open original image",
        zoomIn: "Zoom in",
        zoomOut: "Zoom out",
      },
    },
    zh: {
      docTitle: "AIE-Bench：面向智能体图像编辑的难度分级基准",
      skip: "跳转到正文",
      menu: "打开导航",
      menuClose: "关闭导航",
      title: '<span class="cover-name">AIE-Bench</span><span class="sr-only">：</span><span class="cover-subtitle">面向智能体图像编辑的<span class="cover-subject">难度分级基准</span></span>',
      coverTagline: "沿推理难度与执行难度两个维度，评测智能体图像编辑能力！",
      github: "GitHub",
      data: "数据",
      footer: "香港理工大学 · OPPO研究院",
      backTop: "回到顶部",
      nav: { overview: "概览", leaderboard: "排行榜" },
      affiliation: {
        polyu: "香港理工大学",
        oppo: "OPPO研究院",
      },
      cover: {
        updatedLabel: "最近更新：",
        updated: "2026年12月29日",
        updatedNotice: "排行榜共收录 27 个已评估方法。",
      },
      overview: {
        title: "概览",
        note: "一个基准，两个难度维度",
        intro: "智能体图像编辑（AIE）系统已成为单轮编辑模型之外的一类强有力选择，但现有基准只在扁平的任务分类体系上报告分数，无法考察 AIE 系统的内在行为。<strong>AIE-Bench</strong> 填补了这一空白：它包含 31 种编辑类型的 1,000 个编辑样本，并围绕 AIE 的两个核心维度组织：<strong>推理难度</strong>（意图的直接程度以及指令所需的推理量）与<strong>执行难度</strong>（场景复杂度、子任务数量以及所需修改的范围）。两个维度组合出四个难度组：双易、推理难、执行难与双难。每个样本都由内容相关的原子评分细则定义，用于指导 MLLM 评判，从而在困难样本上给出稳健的评估。我们还提出 <strong>AIE-Router</strong>，一种基于路由的 AIE 系统，能够为不同的编辑任务自适应地分配算力。在 20 个已评估的图像编辑方法中，智能体方法在推理密集型样本上提升了显著，在执行困难样本上的提升则较为有限；AIE-Router 以更高的效率展现出强大的编辑能力。",
        figure: "图 1.",
        caption: "AIE-Bench 及其上的模型表现概览。示例按推理难度与执行难度分组；右下角按所有已评估方法的综合编辑成功率（SR）排序。",
        enlarge: "放大图片",
        teaserAlt: "AIE-Bench 概览：按推理难度与执行难度分组的编辑示例，以及按综合编辑成功率排序的已评估方法。",
      },
      leaderboard: {
        title: "排行榜",
        note: "27 个已评估方法 · 4 个难度组",
        updated: '截至 <time datetime="2026-12-29">2026年12月29日</time>',
        intro: "所有已评估方法在四个难度组及综合指标上的成绩。点击列标题可排序，使用筛选或搜索缩小表格范围，点击总览图中的条形可直接跳转到对应行。",
        indexTitle: "AIE-Bench 排行榜总览",
        indexSub: "27 个方法 · 越高越好",
        indexSr: "综合 SR（%）",
        indexSrSub: "编辑成功率",
        indexCp: "综合 CP",
        indexCpSub: "内容保持度",
        indexJump: "在排行榜中跳转到 {name}",
        boardTitle: "全部已评估方法",
        boardMeta: "27 个方法 · SR（%）与 CP，越高越好",
        boardDescription: "四个难度组及综合的 SR 与 CP。可按方法类型筛选或输入名称查找，点击任意列标题即可排序。",
        all: "全部",
        proprietary: "专有",
        open: "开源",
        search: "搜索方法",
        filterLabel: "方法类型",
        defaultRanking: "默认显示综合 SR 前 10 名",
        evaluationDetailsLabel: "评估细节",
        evaluationDetails: "<strong>SR</strong>（成功率，%）是满足指令并达到足够图像质量的编辑样本比例，由基于评分细则的指令遵循（IF）与图像质量（IQ）得分计算得到。<strong>CP</strong>（内容保持度）在局部编辑的未编辑区域上结合 PSNR 与 SSIM 计算，全局编辑不适用。<strong>Overall</strong> 为四个难度组的加权综合（双易 30%、推理难 25%、执行难 25%、双难 20%），SR 与 CP 采用相同权重。所有列均为越高越好。",
        method: "方法",
        rank: "排名",
        results: "条结果",
        sorted: "排序依据",
        sort: "排序",
        showMore: "显示全部 {n} 个方法",
        showLess: "收起",
        noResults: "没有符合当前筛选条件的方法。",
        groups: { overall: "综合", bothEasy: "双易", reasonHard: "推理难", execHard: "执行难", bothHard: "双难" },
        groupNotes: {
          overall: "四个难度组的加权综合（双易 30%、推理难 25%、执行难 25%、双难 20%）。",
          bothEasy: "基础编辑：意图直接、场景简单。",
          reasonHard: "意图隐式，需要空间、时序、物理、因果或知识推理。",
          execHard: "场景复杂、要求细致或需要多步修改。",
          bothHard: "推理密集与执行困难兼有。",
        },
      },
      dialog: {
        title: "图 1 · AIE-Bench 概览",
        close: "关闭图片",
        original: "查看原图",
        zoomIn: "放大",
        zoomOut: "缩小",
      },
    },
  };

  // Counts and dates follow docs/data.js so the page stays in sync with README.md.
  (function applyDataMeta() {
    const iso = DATA && /^\d{4}-\d{2}-\d{2}$/.test(DATA.updated || "") ? DATA.updated : "2026-12-29";
    const [year, month, day] = iso.split("-").map(Number);
    const enDate = new Date(Date.UTC(year, month - 1, day)).toLocaleDateString("en-US", {
      month: "long", day: "numeric", year: "numeric", timeZone: "UTC",
    });
    const zhDate = `${year}年${month}月${day}日`;
    const total = METHODS.length;
    TEXT.en.cover.updated = enDate;
    TEXT.en.cover.updatedNotice = `${total} evaluated methods on the leaderboard.`;
    TEXT.en.leaderboard.note = `${total} evaluated methods · 4 difficulty groups`;
    TEXT.en.leaderboard.updated = `As of <time datetime="${iso}">${enDate}</time>`;
    TEXT.en.leaderboard.indexSub = `${total} methods · higher is better`;
    TEXT.en.leaderboard.boardMeta = `${total} methods · SR (%) and CP, higher is better`;
    TEXT.zh.cover.updated = zhDate;
    TEXT.zh.cover.updatedNotice = `排行榜共收录 ${total} 个已评估方法。`;
    TEXT.zh.leaderboard.note = `${total} 个已评估方法 · 4 个难度组`;
    TEXT.zh.leaderboard.updated = `截至 <time datetime="${iso}">${zhDate}</time>`;
    TEXT.zh.leaderboard.indexSub = `${total} 个方法 · 越高越好`;
    TEXT.zh.leaderboard.boardMeta = `${total} 个方法 · SR（%）与 CP，越高越好`;
  })();

  const params = new URLSearchParams(location.search);
  let language = params.get("lang") === "zh" ? "zh" : "en";

  const state = {
    sort: SORT_KEYS.includes(params.get("sort")) ? params.get("sort") : SORT_FALLBACK,
    direction: params.get("dir") === "asc" ? "asc" : "desc",
    type: ["proprietary", "open"].includes(params.get("type")) ? params.get("type") : "all",
    query: (params.get("q") || "").slice(0, 120),
    expanded: false,
    detailsOpen: false,
  };

  function getText(key) {
    return key.split(".").reduce((value, part) => value?.[part], TEXT[language]) ?? key;
  }

  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
    })[char]);
  }

  function formatValue(value, metric) {
    return value.toFixed(metric.decimals);
  }

  function metricLabel(key, t) {
    const [group, metric] = key.split("_");
    return `${t.groups[group]} · ${metric.toUpperCase()}`;
  }

  // Best and second-best value of every column across the whole leaderboard.
  const LEADERS = {};
  for (const group of GROUPS) {
    for (const metric of METRICS) {
      const key = `${group.key}_${metric.key}`;
      const values = [...new Set(METHODS.map(method => method[group.key][metric.key]))].sort((a, b) => b - a);
      LEADERS[key] = values.slice(0, 2);
    }
  }

  function sortRows(rows, key, direction) {
    const [group, metric] = key.split("_");
    const sign = direction === "asc" ? 1 : -1;
    return [...rows].sort((a, b) => {
      const av = a[group][metric];
      const bv = b[group][metric];
      if (av !== bv) return sign * (av - bv);
      return a.rank - b.rank;
    });
  }

  function selectRows() {
    const query = state.query.trim().toLowerCase();
    return sortRows(METHODS.filter(method =>
      (state.type === "all" || method.group === state.type) &&
      (!query || method.name.toLowerCase().includes(query))
    ), state.sort, state.direction);
  }

  /* ---------- Leaderboard index (bar panels) ---------- */

  function renderIndex() {
    const root = $("#leaderboard-index");
    if (!root) return;
    const t = TEXT[language].leaderboard;
    const panels = [
      { metric: "sr", title: t.indexSr, subtitle: t.indexSrSub, max: 100, ticks: [0, 25, 50, 75, 100], color: "#a02f42" },
      { metric: "cp", title: t.indexCp, subtitle: t.indexCpSub, max: 1, ticks: [0, 0.25, 0.5, 0.75, 1], color: "#005c41" },
    ];
    const metricDef = metric => METRICS.find(item => item.key === metric);
    root.innerHTML = `<h3 class="index-title" id="index-title">${t.indexTitle} <sub>${t.indexSub}</sub></h3>
      <div class="index-panels">${panels.map(panel => {
        const rows = [...METHODS].sort((a, b) => b.overall[panel.metric] - a.overall[panel.metric] || a.rank - b.rank);
        return `<div class="index-panel" style="--index-color:${panel.color}">
          <h4>${panel.title}</h4>
          <p class="index-subtitle">${panel.subtitle}</p>
          <div class="index-axis" aria-hidden="true"><div class="index-ticks">${panel.ticks.map(tick =>
            `<span style="left:${(tick / panel.max) * 100}%">${tick}</span>`).join("")}</div></div>
          ${rows.map(method => {
            const value = method.overall[panel.metric];
            const label = `${t.indexJump.replace("{name}", method.name)} — ${panel.title}: ${formatValue(value, metricDef(panel.metric))}`;
            return `<button type="button" class="index-model" data-jump="${escapeHTML(method.name)}" style="--index-progress:${value / panel.max}" aria-label="${escapeHTML(label)}" title="${escapeHTML(label)}">
              <span class="index-label"><span class="index-name">${escapeHTML(method.name)}</span><span class="index-input">${t[method.group]}</span></span>
              <span class="index-plot"><span class="index-column"></span><span class="index-value">${formatValue(value, metricDef(panel.metric))}</span></span>
            </button>`;
          }).join("")}
        </div>`;
      }).join("")}</div>`;
    measureIndex();
  }

  function measureIndex() {
    $$(".index-plot", $("#leaderboard-index")).forEach(plot => {
      const width = plot.getBoundingClientRect().width;
      plot.style.setProperty("--index-width", `${width}px`);
      plot.style.setProperty("--index-step", `${width / 4}px`);
    });
  }

  /* ---------- Leaderboard table ---------- */

  function sortHeader(key, label, t) {
    const active = state.sort === key;
    const ariaSort = active ? (state.direction === "asc" ? "ascending" : "descending") : "none";
    const iconName = active ? (state.direction === "asc" ? "arrowUp" : "arrowDown") : "sort";
    const groupEnd = key.endsWith("_cp") ? " group-end" : "";
    const accessible = `${t.sort}: ${metricLabel(key, t)}`;
    return `<th scope="col" data-key="${key}" aria-sort="${ariaSort}" class="${groupEnd.trim()}">
      <button type="button" class="sort-button" data-sort="${key}" aria-label="${escapeHTML(accessible)}" title="${escapeHTML(accessible)}"><span>${label}</span>${icon(iconName, "sort-icon")}</button></th>`;
  }

  function rowMarkup(method, t) {
    const medal = ["gold", "silver", "bronze"][method.rank - 1];
    const cells = GROUPS.map(group => METRICS.map(metric => {
      const key = `${group.key}_${metric.key}`;
      const value = method[group.key][metric.key];
      const [best, second] = LEADERS[key];
      const classes = [
        key.endsWith("_cp") ? "group-end" : "",
        value === best ? "best-score" : "",
        value === second ? "second-score" : "",
      ].filter(Boolean).join(" ");
      return `<td data-key="${key}" class="${classes}">${formatValue(value, metric)}</td>`;
    }).join("")).join("");
    return `<tr data-model="${escapeHTML(method.name)}" data-group="${method.group}" tabindex="-1">
      <th scope="row" class="pinned model-cell"><div class="model-label">
        <span class="model-rank${medal ? ` rank-${medal}` : ""}"><span class="sr-only">${t.rank} </span>${method.rank}</span>
        <span class="model-name">${escapeHTML(method.name)}</span>
      </div></th>
      ${cells}</tr>`;
  }

  function boardMarkup(t) {
    const selected = selectRows();
    const visible = state.expanded ? selected : selected.slice(0, LIMIT);
    const columnCount = 1 + GROUPS.length * METRICS.length;
    const header = `<thead><tr>
      <th class="pinned" rowspan="2" scope="col">${t.method}</th>
      ${GROUPS.map(group => `<th scope="colgroup" colspan="${METRICS.length}" class="group-header group-end" title="${escapeHTML(t.groupNotes[group.key])}">${t.groups[group.key]}</th>`).join("")}
      </tr><tr>${GROUPS.map(group => METRICS.map(metric => sortHeader(`${group.key}_${metric.key}`, metric.label, t)).join("")).join("")}</tr></thead>`;
    const body = visible.map(method => rowMarkup(method, t)).join("") ||
      `<tr><td colspan="${columnCount}" class="empty-state">${t.noResults}</td></tr>`;
    const cols = `<colgroup><col class="model-col">${GROUPS.map(() => METRICS.map(() => '<col class="score-col">').join("")).join("")}</colgroup>`;
    return `<div class="board-title-row"><h3>${t.boardTitle}</h3><span class="track-meta">${t.boardMeta}</span></div>
      <p class="track-description">${t.boardDescription}</p>
      <div class="board-toolbar">
        <div class="filters" role="group" aria-label="${escapeHTML(t.filterLabel)}">
          ${["all", "proprietary", "open"].map(type => `<button type="button" data-filter="${type}" aria-pressed="${state.type === type}">${t[type]}</button>`).join("")}
        </div>
        <span class="default-ranking">${t.defaultRanking}</span>
        <label class="model-search">${icon("search")}<input type="search" maxlength="120" autocomplete="off" aria-label="${escapeHTML(t.search)}" placeholder="${escapeHTML(t.search)}" value="${escapeHTML(state.query)}"></label>
      </div>
      <details class="evaluation-details"${state.detailsOpen ? " open" : ""}><summary>${t.evaluationDetailsLabel}</summary><p>${t.evaluationDetails}</p></details>
      <div class="table-frame">
        <div class="table-scroll" tabindex="0" role="region" aria-label="${escapeHTML(t.boardTitle)}">
          <table class="results-table" aria-label="${escapeHTML(t.boardTitle)}">${cols}${header}<tbody id="board-rows">${body}</tbody></table>
        </div>
      </div>
      <div class="board-footer" aria-live="polite" aria-atomic="true">
        <span>${visible.length} / ${selected.length} ${t.results}</span>
        <span>${t.sorted}: ${metricLabel(state.sort, t)} ${state.direction === "asc" ? "↑" : "↓"}</span>
      </div>
      <div class="board-pagination"${selected.length <= LIMIT ? " hidden" : ""}>
        <button type="button" class="action-button" data-board-expand aria-expanded="${Boolean(state.expanded)}" aria-controls="board-rows">${state.expanded ? t.showLess : t.showMore.replace("{n}", selected.length)}${icon(state.expanded ? "arrowUp" : "arrowDown")}</button>
      </div>`;
  }

  let disposeSticky = null;

  function renderBoard() {
    const block = $("#leaderboard-block");
    if (!block) return;
    const existing = $(".evaluation-details", block);
    if (existing) state.detailsOpen = existing.open;
    const scroll = $(".table-scroll", block)?.scrollLeft || 0;
    disposeSticky?.();
    disposeSticky = null;
    block.innerHTML = boardMarkup(TEXT[language].leaderboard);
    const scroller = $(".table-scroll", block);
    scroller.scrollLeft = scroll;
    disposeSticky = mountStickyTableHeader(scroller);
  }

  function updateTableRows() {
    const block = $("#leaderboard-block");
    if (!block) return;
    const scratch = document.createElement("div");
    scratch.innerHTML = boardMarkup(TEXT[language].leaderboard);
    $("#board-rows", block).replaceWith($("#board-rows", scratch));
    $(".board-footer", block).replaceWith($(".board-footer", scratch));
    $(".board-pagination", block).replaceWith($(".board-pagination", scratch));
  }

  // Visual copy of the table header that sticks to the top of the viewport
  // while the table is on screen; the real header stays in the table for
  // semantics and keyboard focus.
  function mountStickyTableHeader(scroller) {
    const table = scroller.querySelector("table");
    const header = table.tHead;
    const frameElement = scroller.parentElement;
    const sticky = document.createElement("div");
    sticky.className = "sticky-table-header";
    sticky.setAttribute("aria-hidden", "true");
    const viewport = document.createElement("div");
    viewport.className = "sticky-table-viewport";
    const copy = table.cloneNode(false);
    copy.removeAttribute("aria-label");
    copy.append(table.querySelector("colgroup").cloneNode(true), header.cloneNode(true));
    copy.querySelectorAll("button").forEach(button => { button.tabIndex = -1; });
    viewport.append(copy);
    sticky.append(viewport);
    scroller.before(sticky);
    let frame = 0;

    function syncScroll() {
      viewport.scrollLeft = scroller.scrollLeft;
    }

    function update() {
      frame = 0;
      copy.style.width = `${table.getBoundingClientRect().width}px`;
      frameElement.style.setProperty("--table-sticky-height", `${copy.getBoundingClientRect().height + 1}px`);
      syncScroll();
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    sticky.addEventListener("mousedown", event => { event.preventDefault(); });
    sticky.addEventListener("click", event => {
      const button = event.target.closest("[data-sort]");
      if (!button) return;
      event.stopPropagation();
      header.querySelector(`[data-sort="${button.dataset.sort}"]`).click();
    });
    function syncFocus() {
      const key = document.activeElement?.closest("[data-sort]")?.dataset.sort;
      copy.querySelectorAll("[data-sort]").forEach(button => {
        button.classList.toggle("is-keyboard-focus",
          button.dataset.sort === key && document.activeElement.matches(":focus-visible"));
      });
    }
    header.addEventListener("focusin", syncFocus);
    header.addEventListener("focusout", () => {
      copy.querySelectorAll(".is-keyboard-focus").forEach(button => button.classList.remove("is-keyboard-focus"));
    });
    const resize = new ResizeObserver(schedule);
    resize.observe(table);
    resize.observe(header);
    resize.observe(scroller);
    scroller.addEventListener("scroll", syncScroll, { passive: true });
    update();

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      scroller.removeEventListener("scroll", syncScroll);
      header.removeEventListener("focusin", syncFocus);
      sticky.remove();
      frameElement.style.removeProperty("--table-sticky-height");
    };
  }

  /* ---------- Navigation, language, URL ---------- */

  const mast = $(".site-mast");
  const menuToggle = $(".menu-toggle", mast);
  const menuNav = $(".mast-nav", mast);

  function isMenuOpen() {
    return menuToggle.getAttribute("aria-expanded") === "true";
  }

  function setMenuOpen(open) {
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", getText(open ? "menuClose" : "menu"));
    menuToggle.innerHTML = icon(open ? "close" : "menu");
  }

  menuToggle.addEventListener("click", () => setMenuOpen(!isMenuOpen()));
  menuNav.addEventListener("click", event => {
    if (event.target.closest("a") && isMenuOpen()) setMenuOpen(false);
  });
  document.addEventListener("click", event => {
    if (isMenuOpen() && !mast.contains(event.target)) setMenuOpen(false);
  });
  mast.addEventListener("focusout", event => {
    if (isMenuOpen() && event.relatedTarget && !mast.contains(event.relatedTarget)) setMenuOpen(false);
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && isMenuOpen()) {
      setMenuOpen(false);
      menuToggle.focus({ preventScroll: true });
    }
  });
  window.addEventListener("resize", () => {
    if (isMenuOpen() && !menuToggle.getClientRects().length) setMenuOpen(false);
  });

  function updateNavigation() {
    const offset = mast.getBoundingClientRect().height + 24;
    const sections = $$(".page-section");
    const atEnd = scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
    let current = atEnd ? sections[sections.length - 1] : null;
    if (!current) {
      for (const el of sections) {
        if (el.getBoundingClientRect().top <= offset) current = el;
      }
    }
    $$("[data-section]", mast).forEach(link => {
      if (link.dataset.section === current?.id) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  }

  // Scroll without the CSS smooth animation (scroll-behavior: smooth applies
  // to behavior "auto", so temporarily switch it off).
  function scrollInstant(x, y) {
    const root = document.documentElement;
    const previous = root.style.scrollBehavior;
    root.style.scrollBehavior = "auto";
    window.scrollTo(x, y);
    root.style.scrollBehavior = previous;
  }

  function scrollToSection(id, behavior = "smooth") {
    const target = id === "top" ? null : document.getElementById(id);
    if (id !== "top" && !target) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const offset = mast.getBoundingClientRect().height;
    const top = Math.max(0, id === "top" ? 0 : scrollY + target.getBoundingClientRect().top - offset);
    if (behavior === "smooth" && !reduced) window.scrollTo({ top, behavior: "smooth" });
    else scrollInstant(scrollX, top);
  }

  function updateURL() {
    const url = new URL(location.href);
    url.searchParams.delete("lang");
    if (language === "zh") url.searchParams.set("lang", "zh");
    for (const [suffix, value, fallback] of [
      ["sort", state.sort, SORT_FALLBACK], ["dir", state.direction, "desc"],
      ["type", state.type, "all"], ["q", state.query, ""],
    ]) {
      if (value === fallback) url.searchParams.delete(suffix);
      else url.searchParams.set(suffix, value);
    }
    history.replaceState(null, "", url);
  }

  function render() {
    document.documentElement.lang = language === "zh" ? "zh-CN" : "en";
    document.title = getText("docTitle");
    $$("[data-i18n]").forEach(el => { el.innerHTML = getText(el.dataset.i18n); });
    $$("[data-i18n-title]").forEach(el => {
      el.title = getText(el.dataset.i18nTitle);
      el.setAttribute("aria-label", el.title);
    });
    $$("[data-i18n-alt]").forEach(el => { el.alt = getText(el.dataset.i18nAlt); });
    $$("[data-lang]").forEach(el => el.setAttribute("aria-pressed", String(el.dataset.lang === language)));
    setMenuOpen(isMenuOpen());
    renderIndex();
    renderBoard();
  }

  function switchLanguage(next) {
    if (next === language) return;
    const offset = mast.getBoundingClientRect().height + 24;
    let landmark = $(".cover"), bestTop = -Infinity;
    for (const el of $$(".cover, .page-section")) {
      const top = el.getBoundingClientRect().top;
      if (top <= offset && top > bestTop) { landmark = el; bestTop = top; }
    }
    const oldTop = landmark.getBoundingClientRect().top;
    language = next;
    render();
    updateURL();
    scrollInstant(scrollX, scrollY + landmark.getBoundingClientRect().top - oldTop);
    updateNavigation();  }

  /* ---------- Figure dialog ---------- */

  const dialog = $("#image-dialog");
  let openedFigure = null;

  function openFigure() {
    openedFigure = "teaser";
    $("#image-dialog-title").textContent = getText("dialog.title");
    const img = $("#dialog-image");
    img.src = "assets/teaser.png";
    img.alt = getText("overview.teaserAlt");
    $("#original-image").href = img.src;
    for (const [selector, key] of [
      ["[data-close-dialog]", "dialog.close"], ["[data-image-zoom]", "dialog.zoomIn"], ["#original-image", "dialog.original"],
    ]) {
      const el = $(selector);
      el.title = getText(key);
      el.setAttribute("aria-label", getText(key));
    }
    $("[data-image-zoom]").innerHTML = icon("zoomIn");
    $(".dialog-canvas").classList.remove("is-zoomed");
    document.body.classList.add("dialog-open");
    dialog.showModal();
    $("[data-close-dialog]").focus();
  }

  dialog.addEventListener("close", () => {
    document.body.classList.remove("dialog-open");
    if (openedFigure) $("[data-enlarge]")?.focus({ preventScroll: true });
    openedFigure = null;
  });
  dialog.addEventListener("click", event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });

  /* ---------- Global events ---------- */

  document.addEventListener("click", event => {
    const anchor = event.target.closest('a[href^="#"]');
    if (anchor && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
      const hash = anchor.getAttribute("href");
      const id = hash.slice(1);
      if (id && (id === "top" || document.getElementById(id))) {
        event.preventDefault();
        if (location.hash !== hash) history.pushState(null, "", hash);
        scrollToSection(id);
        if (anchor.hasAttribute("data-section") || anchor.closest(".cover-update") || anchor.classList.contains("skip-link")) {
          const target = document.getElementById(id);
          if (target) {
            target.setAttribute("tabindex", "-1");
            target.focus({ preventScroll: true });
          }
        }
      }
    }

    const langButton = event.target.closest("[data-lang]");
    if (langButton) switchLanguage(langButton.dataset.lang);

    const block = $("#leaderboard-block");
    if (block && block.contains(event.target)) {
      const expand = event.target.closest("[data-board-expand]");
      if (expand) {
        state.expanded = !state.expanded;
        updateTableRows();
        const target = state.expanded
          ? $("#board-rows", block).rows[LIMIT]
          : $("[data-board-expand]", block);
        target.focus({ preventScroll: true });
        target.scrollIntoView({ block: "nearest", inline: "nearest" });
        return;
      }
      const filter = event.target.closest("[data-filter]");
      const sort = event.target.closest("[data-sort]");
      if (filter || sort) {
        const scrollTop = window.scrollY;
        if (filter) {
          state.type = filter.dataset.filter;
        } else {
          const key = sort.dataset.sort;
          state.direction = state.sort === key && state.direction === "desc" ? "asc" : "desc";
          state.sort = key;
        }
        renderBoard();
        updateURL();
        const selector = filter ? `[data-filter="${state.type}"]` : `.table-scroll [data-sort="${state.sort}"]`;
        $(selector, block)?.focus({ preventScroll: true });
        if (sort) scrollInstant(scrollX, scrollTop);
        return;
      }
    }

    const jump = event.target.closest("[data-jump]");
    if (jump) {
      const name = jump.dataset.jump;
      state.type = "all";
      state.query = "";
      state.expanded = true;
      renderBoard();
      updateURL();
      $$("#leaderboard-block tbody tr").forEach(tr => tr.classList.remove("is-target"));
      const row = $$("#leaderboard-block tbody tr").find(tr => tr.dataset.model === name);
      if (row) {
        row.classList.add("is-target");
        row.scrollIntoView({ block: "center", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
        row.focus({ preventScroll: true });
      }
      return;
    }

    const enlarge = event.target.closest("[data-enlarge]");
    if (enlarge) openFigure();

    if (event.target.closest("[data-close-dialog]")) dialog.close();

    const zoomButton = event.target.closest("[data-image-zoom]");
    if (zoomButton) {
      const zoomed = $(".dialog-canvas").classList.toggle("is-zoomed");
      const label = getText(zoomed ? "dialog.zoomOut" : "dialog.zoomIn");
      zoomButton.title = label;
      zoomButton.setAttribute("aria-label", label);
      zoomButton.innerHTML = icon(zoomed ? "zoomOut" : "zoomIn");
    }
  });

  document.addEventListener("input", event => {
    if (!event.target.matches(".model-search input")) return;
    state.query = event.target.value;
    updateTableRows();
    updateURL();
  });

  let ticking = false;
  window.addEventListener("scroll", () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      updateNavigation();
      ticking = false;
    });
  }, { passive: true });
  window.addEventListener("resize", () => {
    updateNavigation();
    measureIndex();
  });
  window.addEventListener("popstate", () => {
    const restored = new URLSearchParams(location.search);
    language = restored.get("lang") === "zh" ? "zh" : "en";
    state.sort = SORT_KEYS.includes(restored.get("sort")) ? restored.get("sort") : SORT_FALLBACK;
    state.direction = restored.get("dir") === "asc" ? "asc" : "desc";
    state.type = ["proprietary", "open"].includes(restored.get("type")) ? restored.get("type") : "all";
    state.query = (restored.get("q") || "").slice(0, 120);
    state.expanded = false;
    render();
    updateNavigation();
  });

  render();
  updateNavigation();
  if (location.hash) {
    const id = location.hash.slice(1);
    if (id === "top" || document.getElementById(id)) scrollToSection(id, "instant");
  }
})();
