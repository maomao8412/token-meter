/* Token 账本 — mobile-first PWA */
(() => {
  "use strict";

  const ICONS = {
    home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M9.5 21v-6h5v6"/>',
    list: '<path d="M8 6h13M8 12h13M8 18h13"/><path d="M3 6h.01M3 12h.01M3 18h.01"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    layers: '<path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5"/><path d="m3 16 9 5 9-5"/>',
    settings: '<path d="M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z"/><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.88l.06.06-2.12 2.12-.06-.06a1.7 1.7 0 0 0-1.88-.34 1.7 1.7 0 0 0-1.03 1.56V20h-3v-.08a1.7 1.7 0 0 0-1.03-1.56 1.7 1.7 0 0 0-1.88.34l-.06.06-2.12-2.12.06-.06A1.7 1.7 0 0 0 7.02 15a1.7 1.7 0 0 0-1.56-1.03H5.4v-3h.06A1.7 1.7 0 0 0 7.02 9.9a1.7 1.7 0 0 0-.34-1.88l-.06-.06 2.12-2.12.06.06a1.7 1.7 0 0 0 1.88.34A1.7 1.7 0 0 0 11.7 4.7V4.6h3v.1a1.7 1.7 0 0 0 1.03 1.56 1.7 1.7 0 0 0 1.88-.34l.06-.06 2.12 2.12-.06.06a1.7 1.7 0 0 0-.34 1.88 1.7 1.7 0 0 0 1.56 1.03h.08v3h-.08A1.7 1.7 0 0 0 19.4 15Z"/>',
    trash: '<path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="m6 6 1 15h10l1-15"/><path d="M10 11v6M14 11v6"/>',
    edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
    download: '<path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/>',
    upload: '<path d="M12 21V9"/><path d="m7 14 5-5 5 5"/><path d="M5 3h14"/>',
    copy: '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1"/>',
    x: '<path d="m6 6 12 12M18 6 6 18"/>',
    check: '<path d="m5 12 4 4L19 6"/>',
    alert: '<path d="M12 3 2.5 20h19L12 3Z"/><path d="M12 9v5M12 17h.01"/>',
    key: '<circle cx="7.5" cy="15.5" r="4.5"/><path d="m11 12 9-9"/><path d="m17 4 3 3"/><path d="m14 7 3 3"/>',
    cloud: '<path d="M17.5 19H7a4 4 0 1 1 .5-7.97A6 6 0 0 1 19 12.5 3.5 3.5 0 0 1 17.5 19Z"/>',
    spark: '<path d="m12 3 1.6 5.4L19 10l-5.4 1.6L12 17l-1.6-5.4L5 10l5.4-1.6L12 3Z"/><path d="m19 16 .8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16Z"/>',
    wallet: '<path d="M4 7V5a2 2 0 0 1 2-2h12v4"/><path d="M4 7h16v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7Z"/><path d="M16 13h2"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 11h18"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
    refresh: '<path d="M21 12a9 9 0 0 1-15.5 6.2L3 16"/><path d="M3 21v-5h5"/><path d="M3 12A9 9 0 0 1 18.5 5.8L21 8"/><path d="M21 3v5h-5"/>',
    lock: '<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
    server: '<rect x="3" y="4" width="18" height="6" rx="2"/><rect x="3" y="14" width="18" height="6" rx="2"/><path d="M7 7h.01M7 17h.01"/>',
    database: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v6c0 1.7 3.6 3 8 3s8-1.3 8-3V5"/><path d="M4 11v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6"/>',
    arrowUp: '<path d="M12 19V5"/><path d="m6 11 6-6 6 6"/>',
    arrowDown: '<path d="M12 5v14"/><path d="m6 13 6 6 6-6"/>',
    cpu: '<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',
    chevron: '<path d="m9 18 6-6-6-6"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
    chat: '<path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 9 9 0 0 1-3.6-.7L3 21l1.8-4.7A8.4 8.4 0 0 1 4 11.5a8.4 8.4 0 0 1 8.5-8.4A8.4 8.4 0 0 1 21 11.5Z"/><path d="M8.5 11.5h.01M12 11.5h.01M15.5 11.5h.01"/>',
    send: '<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>',
  };

  const SOURCE_META = {
    api: ["API", "badge-api"],
    app: ["App", "badge-app"],
    manual: ["手动", "badge-manual"],
    import: ["导入", "badge-import"],
    mitm: ["抓包", "badge-api"],
    extension: ["扩展", "badge-api"],
    estimate: ["估算", "badge-manual"],
  };

  const HEADER_MAP = {
    "时间": "occurred_at",
    "日期": "occurred_at",
    "time": "occurred_at",
    "date": "occurred_at",
    "平台": "platform_name",
    "platform": "platform_name",
    "platform_name": "platform_name",
    "platform_id": "platform_id",
    "模型": "model",
    "model": "model",
    "输入tokens": "prompt_tokens",
    "输入 tokens": "prompt_tokens",
    "prompt_tokens": "prompt_tokens",
    "输入": "prompt_tokens",
    "输出tokens": "completion_tokens",
    "输出 tokens": "completion_tokens",
    "completion_tokens": "completion_tokens",
    "输出": "completion_tokens",
    "总tokens": "total_tokens",
    "总 tokens": "total_tokens",
    "total_tokens": "total_tokens",
    "total": "total_tokens",
    "费用": "cost",
    "cost": "cost",
    "币种": "currency",
    "currency": "currency",
    "来源": "source",
    "source": "source",
    "备注": "note",
    "note": "note",
  };

  const MODEL_PRESETS = {
    openai: ["gpt-4o-mini", "gpt-4o", "gpt-4.1-mini", "o4-mini"],
    deepseek: ["deepseek-chat", "deepseek-reasoner"],
    doubao: ["doubao-seed-1-6-250615", "doubao-1-5-pro-32k-250115", "doubao-lite-32k-250115"],
    qwen: ["qwen-plus", "qwen-max", "qwen-turbo", "qwen-long"],
    moonshot: ["kimi-latest", "moonshot-v1-8k", "moonshot-v1-32k"],
    zhipu: ["glm-4-flash", "glm-4-plus", "glm-4-air"],
    siliconflow: ["Qwen/Qwen2.5-7B-Instruct", "deepseek-ai/DeepSeek-V3", "THUDM/glm-4-9b-chat"],
    openrouter: ["openai/gpt-4o-mini", "anthropic/claude-3.5-sonnet", "google/gemini-2.0-flash-001"],
    anthropic: ["claude-3-5-sonnet-20241022", "claude-3-5-haiku-20241022"],
    gemini: ["gemini-2.0-flash", "gemini-1.5-pro"],
    qianfan: ["ernie-4.0-8k", "ernie-3.5-8k"],
  };

  const state = {
    token: localStorage.getItem("tm_access") || "",
    data: null,
    summary: null,
    platforms: [],
    settings: null,
    providers: [],
    recent: [],
    records: [],
    recordTotal: 0,
    recordOffset: 0,
    recordsLoaded: false,
    recordsLoading: false,
    tab: "chat",
    filters: { platform_id: "", range: "30d", q: "" },
    addDraft: null,
    installPrompt: null,
    chat: {
      providerId: "",
      model: "",
      messages: [],
      sending: false,
      stream: true,
      error: "",
    },
  };

  let toastTimer = null;
  let searchTimer = null;
  let modalResolve = null;

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function icon(name, cls = "") {
    const path = ICONS[name] || ICONS.info;
    return `<svg class="${cls}" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${path}</svg>`;
  }

  function esc(value) {
    return String(value ?? "").replace(/[&<>"']/g, (ch) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    }[ch]));
  }

  function num(value) {
    const n = Number(value || 0);
    return Number.isFinite(n) ? n : 0;
  }

  function formatTokens(value) {
    const n = num(value);
    if (n >= 1e9) return `${(n / 1e9).toFixed(2).replace(/\.00$/, "")}B`;
    if (n >= 1e6) return `${(n / 1e6).toFixed(2).replace(/\.00$/, "")}M`;
    if (n >= 1e4) return `${(n / 1e3).toFixed(1).replace(/\.0$/, "")}K`;
    return n.toLocaleString("zh-CN");
  }

  function formatExact(value) {
    return num(value).toLocaleString("zh-CN");
  }

  function money(value, currency) {
    const c = currency || state.settings?.currency || "CNY";
    const n = num(value);
    const symbol = c === "USD" ? "$" : "¥";
    if (n === 0) return `${symbol}0.00`;
    if (n > 0 && n < 0.01) return `<${symbol}0.01`;
    return `${symbol}${n.toLocaleString("zh-CN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  }

  function recordCostInApp(record) {
    const source = (record.currency || "CNY").toUpperCase();
    const target = (state.settings?.currency || "CNY").toUpperCase();
    let value = num(record.cost);
    if (source === target) return value;
    const rate = num(state.settings?.usd_to_cny || 7.2);
    if (source === "USD" && target === "CNY") return value * rate;
    if (source === "CNY" && target === "USD") return rate ? value / rate : value;
    return value;
  }

  function getPlatform(id) {
    return state.platforms.find((p) => p.id === id) || null;
  }

  function getProvider(id) {
    return state.providers.find((p) => p.id === id) || null;
  }

  function modelsForProvider(provider) {
    if (!provider) return [];
    return MODEL_PRESETS[provider.platform_id] || MODEL_PRESETS[provider.id] || [];
  }

  function platformColor(id) {
    return getPlatform(id)?.color || "#64748b";
  }

  function initial(name) {
    return String(name || "?").trim().charAt(0).toUpperCase() || "?";
  }

  function sourceMeta(source) {
    return SOURCE_META[source] || [source || "手动", "badge-manual"];
  }

  function todayString() {
    const d = new Date();
    const pad = (n) => String(n).padStart(2, "0");
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  }

  function nowLocalInput() {
    const d = new Date();
    const pad = (n) => String(n).padStart(2, "0");
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
  }

  function toLocalInput(iso) {
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return nowLocalInput();
    const pad = (n) => String(n).padStart(2, "0");
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
  }

  function formatDateTime(iso) {
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return String(iso || "");
    const now = new Date();
    const sameDay = d.toDateString() === now.toDateString();
    if (sameDay) {
      return d.toLocaleTimeString("zh-CN", { hour: "2-digit", minute: "2-digit" });
    }
    const sameYear = d.getFullYear() === now.getFullYear();
    const date = d.toLocaleDateString("zh-CN", sameYear
      ? { month: "2-digit", day: "2-digit" }
      : { year: "numeric", month: "2-digit", day: "2-digit" });
    return `${date} ${d.toLocaleTimeString("zh-CN", { hour: "2-digit", minute: "2-digit" })}`;
  }

  function dayLabel(iso, isLast) {
    if (isLast) return "今天";
    const d = new Date(`${iso}T00:00:00`);
    if (Number.isNaN(d.getTime())) return "";
    return `${d.getMonth() + 1}/${d.getDate()}`;
  }

  function localDateOffset(days) {
    const d = new Date();
    d.setDate(d.getDate() + days);
    const pad = (n) => String(n).padStart(2, "0");
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  }

  function toast(message, type = "") {
    const el = $("#toast");
    if (!el) return;
    el.textContent = message;
    el.className = `toast show ${type}`.trim();
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.className = "toast";
    }, 2400);
  }

  // 部署在子路径（如 /token/）时，API 也要跟着当前目录走
  const API_BASE = (() => {
    const p = location.pathname;
    return p.endsWith("/") ? p : p.replace(/[^/]*$/, "");
  })();

  function apiUrl(path) {
    return path.startsWith("/api") ? API_BASE + path.slice(1) : path;
  }

  async function api(path, options = {}) {
    const opts = { ...options };
    const headers = { ...(opts.headers || {}) };
    if (state.token) headers["X-Access-Token"] = state.token;
    if (opts.body !== undefined && opts.body !== null && typeof opts.body !== "string") {
      headers["Content-Type"] = "application/json";
      opts.body = JSON.stringify(opts.body);
    }
    const res = await fetch(apiUrl(path), { ...opts, headers });
    const contentType = res.headers.get("content-type") || "";
    const payload = contentType.includes("application/json")
      ? await res.json().catch(() => ({}))
      : await res.text();
    if (!res.ok) {
      if (res.status === 401 && path !== "/api/auth") {
        state.token = "";
        localStorage.removeItem("tm_access");
        showAuth();
      }
      const detail = payload && typeof payload === "object" ? payload.detail : payload;
      throw new Error(detail || `请求失败 (${res.status})`);
    }
    return payload;
  }

  function showAuth() {
    $("#boot")?.classList.add("hidden");
    $("#app")?.classList.add("hidden");
    $("#auth")?.classList.remove("hidden");
    setTimeout(() => $("#auth-password")?.focus(), 80);
  }

  async function enterApp() {
    $("#auth")?.classList.add("hidden");
    $("#app")?.classList.remove("hidden");
    try {
      await loadAll();
    } catch (err) {
      toast(err.message || "加载失败", "danger");
      showAuth();
      return;
    }
    $("#boot")?.classList.add("hidden");
  }

  async function loadAll() {
    const data = await api("/api/state?days=30");
    state.data = data;
    state.summary = data.summary;
    state.platforms = data.platforms || [];
    state.settings = data.settings || {};
    state.providers = data.providers || [];
    state.recent = data.recent || [];
    if (!state.addDraft) {
      state.addDraft = {
        platform_id: state.platforms[0]?.id || "other",
        model: "",
        occurred_at: nowLocalInput(),
        prompt_tokens: "",
        completion_tokens: "",
        cost: "",
        note: "",
      };
    } else if (!state.platforms.some((p) => p.id === state.addDraft.platform_id)) {
      state.addDraft.platform_id = state.platforms[0]?.id || "other";
    }
    const chatProvider = getProvider(state.chat.providerId);
    const needSwitch =
      !chatProvider || (isLocalMode() && !state.chat.userPicked && !canDirectConnect(chatProvider));
    if (needSwitch) {
      const pool = state.providers.filter((p) => canDirectConnect(p));
      const first = pool.find((p) => p.has_key && p.enabled) || pool[0] || state.providers[0];
      state.chat.providerId = first?.id || "";
      state.chat.model = first ? modelsForProvider(first)[0] || "" : "";
    } else if (!state.chat.model) {
      state.chat.model = modelsForProvider(chatProvider)[0] || "";
    }
    state.recordsLoaded = false;
    renderTopbar();
    renderTabbar();
    renderView();
  }

  function renderTopbar() {
    const topbar = $("#topbar");
    if (!topbar) return;
    const date = new Date().toLocaleDateString("zh-CN", { month: "long", day: "numeric", weekday: "short" });
    topbar.innerHTML = `
      <div class="topbar-inner">
        <div class="brand-mark">T</div>
        <div class="brand-copy">
          <h1 class="brand-title">Token 账本</h1>
          <p class="brand-sub">${esc(date)} · 全平台用量</p>
        </div>
        <div class="status-pill"><span class="status-dot"></span>${isLocalMode() ? "本机" : "已连接"}</div>
      </div>`;
  }

  function renderTabbar() {
    const tabbar = $("#tabbar");
    if (!tabbar) return;
    const tabs = [
      { id: "chat", label: "对话", icon: "chat" },
      { id: "home", label: "首页", icon: "home" },
      { id: "records", label: "明细", icon: "list" },
      { id: "platforms", label: "平台", icon: "layers" },
      { id: "settings", label: "设置", icon: "settings" },
    ];
    tabbar.innerHTML = tabs
      .map((tab) => `<button class="tab ${state.tab === tab.id ? "active" : ""}" type="button" data-tab="${tab.id}">${icon(tab.icon)}<span>${tab.label}</span></button>`)
      .join("");
  }

  function skeletonView() {
    return `
      <div class="card"><div class="skeleton" style="height:172px;border-radius:18px"></div></div>
      <div class="stat-grid">
        <div class="skeleton" style="height:82px;border-radius:16px"></div>
        <div class="skeleton" style="height:82px;border-radius:16px"></div>
      </div>
      <div class="card" style="margin-top:13px"><div class="skeleton" style="height:150px;border-radius:14px"></div></div>`;
  }

  function renderView() {
    const view = $("#view");
    if (!view) return;
    if (!state.data) {
      view.innerHTML = skeletonView();
      return;
    }
    if (state.tab === "chat") view.innerHTML = renderChat();
    else if (state.tab === "home") view.innerHTML = renderHome() + fabHtml();
    else if (state.tab === "records") view.innerHTML = renderRecords() + fabHtml();
    else if (state.tab === "add") view.innerHTML = renderAdd();
    else if (state.tab === "platforms") view.innerHTML = renderPlatforms();
    else if (state.tab === "settings") view.innerHTML = renderSettings();
    if (state.tab === "records" && !state.recordsLoaded && !state.recordsLoading) {
      loadRecords(true);
    }
    if (state.tab === "chat") scrollChat();
  }

  function fabHtml() {
    return `<button class="fab" type="button" data-action="goto-add" aria-label="手动记一笔">${icon("plus")}</button>`;
  }

  function switchTab(tab) {
    if (state.tab === tab) return;
    state.tab = tab;
    renderTabbar();
    renderView();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  /* ---------------- chat ---------------- */

  function renderChat() {
    const chat = state.chat;
    const providers = state.providers || [];
    const current = getProvider(chat.providerId);
    const withKey = providers.filter((p) => p.has_key && p.enabled);
    const options = providers
      .map((p) => {
        const blocked = !canDirectConnect(p);
        const suffix = blocked ? "（需服务器）" : !p.has_key ? "（未配置 Key）" : !p.enabled ? "（未启用）" : "";
        return `<option value="${esc(p.id)}" ${p.id === chat.providerId ? "selected" : ""} ${blocked ? "disabled" : ""}>${esc(p.name)}${suffix}</option>`;
      })
      .join("");
    const models = modelsForProvider(current);
    const datalist = models.map((m) => `<option value="${esc(m)}"></option>`).join("");

    if (!providers.length) {
      return `<div class="card chat-setup-card">
        <div class="chat-empty-icon">${icon("server")}</div>
        <h3 class="card-title">先添加一个平台</h3>
        <p class="card-sub">填好 API Key 后，就能在这里直接对话，token 和费用自动记账。</p>
        <button class="btn btn-primary btn-block" type="button" data-action="goto-platforms">去添加平台</button>
      </div>`;
    }

    const keyHint = !withKey.length
      ? `<button class="chat-setup" type="button" data-action="goto-platforms">还没有可用的 API Key，点这里去「平台」页填一个 →</button>`
      : "";

    return `
      <div class="chat-page">
        <div class="chat-config">
          <div class="chat-config-row">
            <select class="select chat-provider" id="chat-provider" aria-label="选择平台">${options}</select>
            <div class="chat-model-wrap">
              <input class="input chat-model" id="chat-model" list="chat-model-list" value="${esc(chat.model)}" placeholder="模型名" aria-label="模型名" />
              <button class="chat-model-refresh" type="button" data-action="chat-models" title="拉取模型列表" aria-label="拉取模型列表">${icon("refresh")}</button>
            </div>
            <datalist id="chat-model-list">${datalist}</datalist>
          </div>
          <div class="chat-config-foot">
            <span class="chat-hint">${current?.has_key ? "每次调用自动记账" : "未配置 Key"}${current ? ` · ${esc(current.name)}` : ""}</span>
            <span class="chat-config-actions">
              ${chat.messages.length ? '<button class="chat-clear" type="button" data-action="chat-clear">清空</button>' : ""}
              <label class="chat-stream"><input type="checkbox" id="chat-stream" ${chat.stream ? "checked" : ""}/> 流式</label>
            </span>
          </div>
        </div>
        ${keyHint}
        <div class="chat-log" id="chat-log">${chatMessagesHtml()}</div>
        <div class="chat-composer">
          <textarea class="chat-input" id="chat-input" rows="1" placeholder="问点什么，Enter 发送，Shift+Enter 换行"></textarea>
          <button class="chat-send" type="button" data-action="chat-send" ${chat.sending ? "disabled" : ""} aria-label="发送">${icon("send")}</button>
        </div>
        <p class="chat-footnote">对话内容只经过你配置的平台，账本只记录 token 和费用。</p>
      </div>`;
  }

  function chatMessagesHtml() {
    const chat = state.chat;
    if (!chat.messages.length && !chat.sending) {
      return `<div class="chat-empty">
        <div class="chat-empty-icon">${icon("spark")}</div>
        <p>在这里直接和模型对话</p>
        <span>选平台、选模型、发消息，token 和费用自动进账本</span>
      </div>`;
    }
    const items = chat.messages
      .map((m) => {
        if (m.role === "user") {
          return `<div class="chat-msg chat-msg-user"><div class="chat-bubble">${esc(m.content)}</div></div>`;
        }
        const isError = Boolean(m.error);
        const text = isError ? m.error : m.content || "";
        const meta = [];
        if (m.platform) meta.push(m.platform);
        if (m.model) meta.push(m.model);
        if (m.usage) {
          meta.push(`${formatTokens(m.usage.total_tokens)} tokens`);
          meta.push(money(m.usage.cost, m.usage.currency));
        }
        const metaHtml = meta.length ? `<div class="chat-meta">${meta.map((x) => esc(x)).join(" · ")}</div>` : "";
        return `<div class="chat-msg chat-msg-assistant">
          <div class="chat-bubble ${isError ? "chat-bubble-error" : ""}">${esc(text)}</div>
          ${metaHtml}
        </div>`;
      })
      .join("");
    const typing = chat.sending
      ? `<div class="chat-msg chat-msg-assistant"><div class="chat-bubble chat-typing"><span></span><span></span><span></span></div></div>`
      : "";
    return items + typing;
  }

  function scrollChat() {
    const log = $("#chat-log");
    if (log) log.scrollTop = log.scrollHeight;
    window.scrollTo({ top: document.body.scrollHeight, behavior: "auto" });
  }

  function focusChatInput() {
    setTimeout(() => $("#chat-input")?.focus(), 60);
  }

  function updateStreamingBubble(text) {
    const bubbles = $$("#chat-log .chat-msg-assistant .chat-bubble");
    const bubble = bubbles[bubbles.length - 1];
    if (bubble) bubble.textContent = text;
  }

  async function loadChatModels() {
    const providerId = $("#chat-provider")?.value || state.chat.providerId;
    if (!providerId) {
      toast("先选一个平台", "danger");
      return;
    }
    const provider = getProvider(providerId);
    if (!provider?.has_key) {
      toast("这个平台还没填 API Key", "danger");
      return;
    }
    const btn = $("[data-action='chat-models']");
    if (btn) btn.disabled = true;
    try {
      const data = await api(`/api/providers/${encodeURIComponent(providerId)}/models`);
      const models = data.models || [];
      if (!models.length) {
        toast("平台没返回模型列表，手动填模型名即可", "danger");
        return;
      }
      const list = $("#chat-model-list");
      if (list) list.innerHTML = models.map((m) => `<option value="${esc(m)}"></option>`).join("");
      const input = $("#chat-model");
      if (input && !models.includes(input.value)) {
        input.value = models[0];
        state.chat.model = models[0];
      }
      toast(`已加载 ${models.length} 个模型`, "success");
    } catch (err) {
      toast(err.message || "拉取模型失败", "danger");
    } finally {
      if (btn) btn.disabled = false;
    }
  }

  async function sendChat() {
    const chat = state.chat;
    if (chat.sending) return;
    const providerId = $("#chat-provider")?.value || chat.providerId;
    const model = String($("#chat-model")?.value || chat.model || "").trim();
    const input = $("#chat-input");
    const text = String(input?.value || "").trim();
    if (!providerId) {
      toast("先选一个平台", "danger");
      return;
    }
    if (!model) {
      toast("填一个模型名", "danger");
      return;
    }
    if (!text) return;
    const provider = getProvider(providerId);
    if (!provider) {
      toast("平台不存在，请刷新", "danger");
      return;
    }
    if (!provider.has_key) {
      toast("这个平台还没填 API Key，去「平台」页补上", "danger");
      return;
    }
    if (!provider.enabled) {
      toast("这个平台还没启用，去「平台」页打开开关", "danger");
      return;
    }

    chat.providerId = providerId;
    chat.model = model;
    chat.messages.push({ role: "user", content: text });
    if (input) input.value = "";
    chat.sending = true;
    chat.error = "";
    renderView();
    scrollChat();
    focusChatInput();

    const history = chat.messages
      .filter((m) => !m.error && (m.role === "user" || m.role === "assistant"))
      .slice(-24)
      .map((m) => ({ role: m.role, content: m.content }));

    try {
      const res = await fetch(apiUrl("/api/chat"), {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(state.token ? { "X-Access-Token": state.token } : {}),
        },
        body: JSON.stringify({
          provider_id: providerId,
          model,
          messages: history,
          stream: Boolean(chat.stream),
        }),
      });

      const contentType = res.headers.get("content-type") || "";
      if (!res.ok) {
        const payload = contentType.includes("application/json")
          ? await res.json().catch(() => ({}))
          : await res.text();
        const detail = payload && typeof payload === "object" ? payload.detail : payload;
        throw new Error(detail || `请求失败 (${res.status})`);
      }

      if (contentType.includes("text/event-stream")) {
        const assistant = { role: "assistant", content: "", model, platform: provider.name, usage: null };
        chat.messages.push(assistant);
        chat.sending = false;
        renderView();
        scrollChat();
        focusChatInput();

        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        let buffer = "";
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true });
          let idx = buffer.indexOf("\n");
          while (idx >= 0) {
            const line = buffer.slice(0, idx).trim();
            buffer = buffer.slice(idx + 1);
            idx = buffer.indexOf("\n");
            if (!line.startsWith("data:")) continue;
            const data = line.slice(5).trim();
            if (!data || data === "[DONE]") continue;
            let obj;
            try {
              obj = JSON.parse(data);
            } catch {
              continue;
            }
            if (obj.token_meter) {
              assistant.usage = obj.token_meter;
              continue;
            }
            if (obj.error) {
              assistant.error = obj.error.message || "调用失败";
              continue;
            }
            const delta = obj.choices?.[0]?.delta?.content ?? obj.choices?.[0]?.text;
            if (typeof delta === "string" && delta) {
              assistant.content += delta;
              updateStreamingBubble(assistant.content);
              scrollChat();
            }
          }
        }
        if (!assistant.content && !assistant.error) assistant.content = "（没有返回内容）";
        chat.sending = false;
        renderView();
        scrollChat();
        loadAll().then(focusChatInput).catch(focusChatInput);
        return;
      }

      const data = await res.json();
      chat.messages.push({
        role: "assistant",
        content: data.content || "（没有返回内容）",
        model: data.model || model,
        platform: provider.name,
        usage: data.usage || null,
      });
      chat.sending = false;
      renderView();
      scrollChat();
      loadAll().then(focusChatInput).catch(focusChatInput);
    } catch (err) {
      chat.sending = false;
      chat.messages.push({
        role: "assistant",
        content: "",
        error: err.message || "调用失败",
        model,
        platform: provider.name,
      });
      renderView();
      scrollChat();
      focusChatInput();
    }
  }

  /* ---------------- home ---------------- */

  function renderHome() {
    const summary = state.summary;
    if (!summary) return skeletonView();
    const today = summary.today;
    const month = summary.month;
    const all = summary.all;
    const budget = summary.budget;
    const days = (summary.by_day || []).slice(-14);
    const peakDay = days.length ? Math.max(...days.map((d) => num(d.tokens))) : 0;
    const maxDay = Math.max(1, peakDay);
    const sum14 = days.reduce((acc, d) => acc + num(d.tokens), 0);
    const avg14 = days.length ? Math.round(sum14 / days.length) : 0;

    const chartHtml = days.length
      ? days.map((d, index) => {
          const isToday = index === days.length - 1;
          const pct = Math.max(3, Math.round((num(d.tokens) / maxDay) * 100));
          const showLabel = index === days.length - 1 || index % 2 === 0;
          return `<div class="chart-col ${isToday ? "is-today" : ""} ${num(d.tokens) === 0 ? "is-empty" : ""}" title="${esc(d.date)} · ${formatExact(d.tokens)} tokens">
            <div class="chart-bar-wrap"><div class="chart-bar" style="height:${pct}%"></div></div>
            <div class="chart-label ${showLabel ? "" : "is-hidden"}">${esc(dayLabel(d.date, isToday))}</div>
          </div>`;
        }).join("")
      : `<div class="empty" style="padding:20px 0"><p class="empty-sub">还没有足够的数据</p></div>`;

    const budgetHtml = budget.monthly > 0
      ? `<div class="card">
          <div class="card-head">
            <div><h3 class="card-title">本月预算</h3><p class="card-sub">按当前记账币种折算</p></div>
            <span class="badge ${budget.percent >= 100 ? "badge-app" : ""}">${budget.percent >= 100 ? "已超支" : `${budget.percent}%`}</span>
          </div>
          <div class="budget-top">
            <div class="budget-value">${money(budget.used)}<small>/ ${money(budget.monthly)}</small></div>
            <span class="budget-percent">${budget.remaining > 0 ? `剩余 ${money(budget.remaining)}` : "已超出预算"}</span>
          </div>
          <div class="progress"><div class="progress-fill ${budget.percent >= 100 ? "danger" : budget.percent >= 80 ? "warn" : ""}" style="width:${Math.min(100, budget.percent)}%"></div></div>
          <div class="budget-foot"><span>已用 ${budget.percent}%</span><span>${month.requests} 次请求</span></div>
        </div>`
      : "";

    const platformHtml = summary.by_platform.length
      ? summary.by_platform.slice(0, 8).map((p) => `
          <div class="platform-row">
            <span class="platform-dot" style="--dot:${esc(p.color || "#64748b")}"></span>
            <div class="platform-main">
              <div class="platform-name">${esc(p.platform_name)}</div>
              <div class="platform-sub">${p.requests} 次请求 · ${p.share}%</div>
              <div class="platform-track"><div class="platform-fill" style="--dot:${esc(p.color || "#64748b")};width:${Math.min(100, p.share)}%"></div></div>
            </div>
            <div class="platform-side">
              <div class="platform-tokens">${formatTokens(p.tokens)}</div>
              <div class="platform-cost">${money(p.cost)}</div>
            </div>
          </div>`).join("")
      : `<div class="empty" style="padding:20px 0"><p class="empty-sub">还没有平台数据，先记一笔</p></div>`;

    const estimated = summary.estimated || { requests: 0, tokens: 0, share: 0 };
    const estimateHtml = estimated.requests
      ? `<div class="estimate-note">其中 ${estimated.requests} 条为估算值（${formatTokens(estimated.tokens)} tokens，占 ${estimated.share}%），精度略低于上游返回的 usage。</div>`
      : "";

    const recentHtml = state.recent.length
      ? state.recent.slice(0, 6).map((r) => recordItemHtml(r, false)).join("")
      : `<div class="empty" style="padding:24px 0">
          <div class="empty-icon">${icon("spark")}</div>
          <p class="empty-title">账本还是空的</p>
          <p class="empty-sub">点下面的「记一笔」，把第一笔用量记进来</p>
        </div>`;

    return `
      <section class="hero">
        <div class="hero-top">
          <div class="hero-label"><span class="hero-label-dot"></span>今日 Token</div>
          <div class="hero-date">${esc(new Date().toLocaleDateString("zh-CN", { month: "numeric", day: "numeric" }))}</div>
        </div>
        <div class="hero-number">${formatTokens(today.tokens)}<span class="hero-unit">tokens</span></div>
        <div class="hero-meta">
          <div class="hero-meta-item"><span class="hero-meta-label">今日请求</span><span class="hero-meta-value">${today.requests}</span></div>
          <div class="hero-meta-item"><span class="hero-meta-label">今日费用</span><span class="hero-meta-value">${money(today.cost)}</span></div>
          <div class="hero-meta-item"><span class="hero-meta-label">本月</span><span class="hero-meta-value">${formatTokens(month.tokens)}</span></div>
        </div>
      </section>

      <div class="stat-grid">
        <div class="stat-card">
          <div class="stat-label">${icon("calendar")}本月用量</div>
          <div class="stat-value">${formatTokens(month.tokens)}</div>
          <div class="stat-sub">${money(month.cost)} · ${month.requests} 次</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">${icon("database")}累计用量</div>
          <div class="stat-value">${formatTokens(all.tokens)}</div>
          <div class="stat-sub">${money(all.cost)} · ${all.requests} 次</div>
        </div>
      </div>

      ${budgetHtml}

      <div class="card">
        <div class="card-head">
          <div><h3 class="card-title">近 14 天用量</h3><p class="card-sub">每天的总 token</p></div>
          <span class="badge">${formatTokens(sum14)}</span>
        </div>
        <div class="chart">${chartHtml}</div>
        <div class="chart-legend"><span>峰值 <strong>${formatTokens(peakDay)}</strong></span><span>日均 <strong>${formatTokens(avg14)}</strong></span></div>
      </div>

      ${estimateHtml}

      <div class="section-head">
        <h3 class="section-title">平台分布</h3>
        <button class="section-action" type="button" data-tab="platforms">管理平台</button>
      </div>
      <div class="card"><div class="platform-list">${platformHtml}</div></div>

      <div class="section-head">
        <h3 class="section-title">最近记录</h3>
        <button class="section-action" type="button" data-tab="records">查看全部</button>
      </div>
      <div class="card"><div class="record-list">${recentHtml}</div></div>
    `;
  }

  function recordItemHtml(record, showActions) {
    const color = platformColor(record.platform_id);
    const [sourceLabel, sourceClass] = sourceMeta(record.source);
    const title = record.model || record.platform_name || "未命名";
    const note = record.note
      ? `<span>·</span><span>${esc(record.note.length > 18 ? `${record.note.slice(0, 18)}…` : record.note)}</span>`
      : "";
    const actions = showActions
      ? `<div class="record-actions">
          <button class="icon-btn" type="button" data-action="edit-record" data-id="${esc(record.id)}" aria-label="编辑">${icon("edit")}</button>
          <button class="icon-btn danger" type="button" data-action="delete-record" data-id="${esc(record.id)}" aria-label="删除">${icon("trash")}</button>
        </div>`
      : "";
    return `<div class="record-item">
      <div class="record-icon" style="--dot:${esc(color)}">${esc(initial(title))}</div>
      <div class="record-main">
        <div class="record-title"><span>${esc(title)}</span><span class="badge ${sourceClass}">${esc(sourceLabel)}</span>${record.precision === "estimate" ? '<span class="badge badge-manual">估算</span>' : ""}</div>
        <div class="record-meta"><span>${esc(record.platform_name || "")}</span><span>·</span><span>${esc(formatDateTime(record.occurred_at))}</span>${note}</div>
      </div>
      <div class="record-side">
        <div class="record-tokens">${formatTokens(record.total_tokens)}</div>
        <div class="record-cost">${money(record.cost, record.currency)}</div>
      </div>
      ${actions}
    </div>`;
  }

  /* ---------------- records ---------------- */

  function renderRecords() {
    const platformOptions = state.platforms
      .map((p) => `<option value="${esc(p.id)}" ${state.filters.platform_id === p.id ? "selected" : ""}>${esc(p.name)}</option>`)
      .join("");
    const ranges = [
      ["today", "今天"],
      ["7d", "7 天"],
      ["30d", "30 天"],
      ["all", "全部"],
    ];
    const rangeHtml = ranges
      .map(([value, label]) => `<button class="chip ${state.filters.range === value ? "active" : ""}" type="button" data-action="range" data-value="${value}">${label}</button>`)
      .join("");

    let listHtml = "";
    if (state.recordsLoading && state.records.length === 0) {
      listHtml = `<div class="loading-line"></div><div class="loading-line" style="width:70%"></div><div class="loading-line" style="width:85%"></div>`;
    } else if (state.records.length === 0) {
      listHtml = `<div class="empty">
        <div class="empty-icon">${icon("search")}</div>
        <p class="empty-title">没有找到记录</p>
        <p class="empty-sub">换个筛选条件，或者先去记一笔</p>
      </div>`;
    } else {
      listHtml = state.records.map((r) => recordItemHtml(r, true)).join("");
    }

    const moreHtml = state.records.length < state.recordTotal
      ? `<button class="btn btn-ghost btn-block btn-sm" type="button" data-action="load-more" style="margin-top:14px">${state.recordsLoading ? "加载中…" : `加载更多（${state.records.length}/${state.recordTotal}）`}</button>`
      : "";

    return `
      <div class="filters">
        <div class="range-chips">${rangeHtml}</div>
        <div class="form-row">
          <select class="select" id="filter-platform">
            <option value="">全部平台</option>
            ${platformOptions}
          </select>
          <div class="input-suffix" style="position:relative">
            <input class="input" id="record-search" type="search" placeholder="搜索模型 / 备注" value="${esc(state.filters.q)}" style="padding-left:36px" />
            <span style="position:absolute;left:12px;top:50%;transform:translateY(-50%);color:var(--muted-2);width:15px;height:15px">${icon("search")}</span>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card-head">
          <div><h3 class="card-title">用量明细</h3><p class="card-sub">共 ${state.recordTotal} 条记录</p></div>
          <button class="icon-btn" type="button" data-action="refresh" aria-label="刷新">${icon("refresh")}</button>
        </div>
        <div class="record-list">${listHtml}</div>
        ${moreHtml}
      </div>
    `;
  }

  async function loadRecords(reset) {
    if (state.recordsLoading) return;
    state.recordsLoading = true;
    if (reset) {
      state.records = [];
      state.recordOffset = 0;
      state.recordsLoaded = false;
    }
    renderView();
    try {
      const params = new URLSearchParams();
      if (state.filters.platform_id) params.set("platform_id", state.filters.platform_id);
      if (state.filters.q) params.set("q", state.filters.q);
      const today = todayString();
      if (state.filters.range === "today") {
        params.set("date_from", today);
        params.set("date_to", today);
      } else if (state.filters.range === "7d") {
        params.set("date_from", localDateOffset(-6));
        params.set("date_to", today);
      } else if (state.filters.range === "30d") {
        params.set("date_from", localDateOffset(-29));
        params.set("date_to", today);
      }
      params.set("limit", "50");
      params.set("offset", String(state.records.length));
      const data = await api(`/api/records?${params.toString()}`);
      state.records = reset ? data.items : state.records.concat(data.items);
      state.recordTotal = data.total;
      state.recordOffset = state.records.length;
      state.recordsLoaded = true;
    } catch (err) {
      toast(err.message || "加载明细失败", "danger");
    } finally {
      state.recordsLoading = false;
      renderView();
    }
  }

  /* ---------------- add ---------------- */

  function renderAdd() {
    const draft = state.addDraft || {};
    const platformOptions = state.platforms
      .map((p) => `<option value="${esc(p.id)}" ${draft.platform_id === p.id ? "selected" : ""}>${esc(p.name)}</option>`)
      .join("");
    const quick = state.platforms.slice(0, 6)
      .map((p) => `<button class="chip ${draft.platform_id === p.id ? "active" : ""}" type="button" data-action="quick-platform" data-id="${esc(p.id)}">${esc(p.name)}</button>`)
      .join("");

    return `
      <div class="card">
        <div class="card-head">
          <div><h3 class="card-title">记一笔用量</h3><p class="card-sub">手动补录手机 App、网页端或任何没有接网关的调用</p></div>
          <span class="badge badge-manual">手动</span>
        </div>
        <div class="pill-row" style="margin-top:13px">${quick}</div>
        <form id="add-record-form" style="margin-top:14px">
          <div class="form-row">
            <div class="form-group">
              <label class="form-label">平台</label>
              <select class="select" name="platform_id" id="record-platform">${platformOptions}</select>
            </div>
            <div class="form-group">
              <label class="form-label">模型 <span class="label-hint">可选</span></label>
              <input class="input" name="model" id="record-model" value="${esc(draft.model || "")}" placeholder="gpt-4o / deepseek-chat" />
            </div>
          </div>
          <div class="form-group">
            <label class="form-label">发生时间</label>
            <input class="input" type="datetime-local" name="occurred_at" value="${esc(draft.occurred_at || nowLocalInput())}" />
          </div>
          <div class="form-row">
            <div class="form-group">
              <label class="form-label">输入 tokens</label>
              <input class="input" type="number" inputmode="numeric" min="0" step="1" name="prompt_tokens" id="record-prompt" value="${esc(draft.prompt_tokens || "")}" placeholder="0" />
            </div>
            <div class="form-group">
              <label class="form-label">输出 tokens</label>
              <input class="input" type="number" inputmode="numeric" min="0" step="1" name="completion_tokens" id="record-completion" value="${esc(draft.completion_tokens || "")}" placeholder="0" />
            </div>
          </div>
          <div class="form-group">
            <label class="form-label">费用 <span class="label-hint">留空按平台单价估算</span></label>
            <div class="input-suffix">
              <input class="input" type="number" inputmode="decimal" min="0" step="0.000001" name="cost" id="record-cost" value="${esc(draft.cost || "")}" placeholder="自动计算" />
              <span class="suffix">原币</span>
            </div>
          </div>
          <div class="cost-preview">
            <span>预计费用</span>
            <strong id="cost-preview-value">待计算</strong>
          </div>
          <div class="form-group" style="margin-top:14px">
            <label class="form-label">备注 <span class="label-hint">可选</span></label>
            <input class="input" name="note" value="${esc(draft.note || "")}" placeholder="例如：ChatGPT 网页版 / 某次批量任务" maxlength="120" />
          </div>
          <button class="btn btn-primary btn-block" type="submit">${icon("check")}保存记录</button>
        </form>
      </div>

      <div class="card">
        <div class="card-head">
          <div><h3 class="card-title">为什么还要手动记？</h3><p class="card-sub">手机系统有沙箱，普通 App 读不到别的 App 的 token</p></div>
        </div>
        <p class="form-help" style="margin-top:10px">能改 Base URL 的工具走「平台 → API 网关」自动计量；官方 App（ChatGPT、Claude、豆包等）没有开放逐次用量，只能在这里手动补录，或从账单页复制数字。</p>
      </div>
    `;
  }

  function estimatePlatformCost(platform, prompt, completion) {
    if (!platform) return 0;
    return (prompt / 1e6) * num(platform.input_price) + (completion / 1e6) * num(platform.output_price);
  }

  function updateCostPreview() {
    const platform = getPlatform($("#record-platform")?.value);
    const prompt = num($("#record-prompt")?.value);
    const completion = num($("#record-completion")?.value);
    const costInput = $("#record-cost");
    const target = $("#cost-preview-value");
    if (!target) return;
    if (costInput && String(costInput.value).trim() !== "") {
      target.textContent = money(Number(costInput.value), platform?.currency || state.settings?.currency || "CNY");
      return;
    }
    if (!platform || (!num(platform.input_price) && !num(platform.output_price))) {
      target.textContent = "待设置单价";
      return;
    }
    const estimated = estimatePlatformCost(platform, prompt, completion);
    target.textContent = money(estimated, platform.currency || "CNY");
  }

  async function handleAddRecord(event) {
    event.preventDefault();
    const form = event.target;
    const fd = new FormData(form);
    const prompt = num(fd.get("prompt_tokens"));
    const completion = num(fd.get("completion_tokens"));
    const costRaw = String(fd.get("cost") || "").trim();
    const body = {
      platform_id: String(fd.get("platform_id") || "other"),
      model: String(fd.get("model") || "").trim(),
      prompt_tokens: prompt,
      completion_tokens: completion,
      occurred_at: String(fd.get("occurred_at") || nowLocalInput()),
      source: "manual",
      note: String(fd.get("note") || "").trim(),
    };
    if (costRaw !== "") body.cost = Number(costRaw);
    const btn = form.querySelector('button[type="submit"]');
    if (btn) btn.disabled = true;
    try {
      await api("/api/records", { method: "POST", body });
      toast("已记入账本", "success");
      state.addDraft = {
        platform_id: body.platform_id,
        model: "",
        occurred_at: nowLocalInput(),
        prompt_tokens: "",
        completion_tokens: "",
        cost: "",
        note: "",
      };
      await loadAll();
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      toast(err.message || "保存失败", "danger");
    } finally {
      if (btn) btn.disabled = false;
    }
  }

  /* ---------------- platforms ---------------- */

  function renderPlatforms() {
    const platformHtml = state.platforms.length
      ? state.platforms.map((p) => {
          const price = num(p.input_price) || num(p.output_price)
            ? `${money(p.input_price, p.currency)}/M 输入 · ${money(p.output_price, p.currency)}/M 输出`
            : "未设置单价";
          return `<div class="platform-edit-card">
            <span class="platform-dot" style="--dot:${esc(p.color || "#64748b")}"></span>
            <div class="platform-edit-main">
              <div class="platform-edit-title">${esc(p.name)} ${p.enabled ? "" : '<span class="badge">停用</span>'}</div>
              <div class="platform-edit-sub">${esc(price)}${p.note ? ` · ${esc(p.note)}` : ""}</div>
            </div>
            <div class="platform-edit-actions">
              <button class="switch ${p.enabled ? "on" : ""}" type="button" data-action="toggle-platform" data-id="${esc(p.id)}" aria-label="启用平台"></button>
              <button class="icon-btn" type="button" data-action="edit-platform" data-id="${esc(p.id)}" aria-label="编辑">${icon("edit")}</button>
              <button class="icon-btn danger" type="button" data-action="delete-platform" data-id="${esc(p.id)}" aria-label="删除">${icon("trash")}</button>
            </div>
          </div>`;
        }).join("")
      : `<div class="empty" style="padding:22px 0"><p class="empty-sub">还没有平台</p></div>`;

    const providerHtml = state.providers.length
      ? state.providers.map((p) => {
          const platform = getPlatform(p.platform_id);
          const gateway = `${location.origin}/proxy/${p.id}/v1`;
          return `<div class="provider-card">
            <div class="provider-head">
              <span class="platform-dot" style="--dot:${esc(platform?.color || "#64748b")}"></span>
              <div class="provider-name">${esc(p.name)}</div>
              <span class="badge ${p.has_key ? "badge-api" : ""}">${p.has_key ? "Key 已配置" : "未配置 Key"}</span>
              <button class="switch ${p.enabled ? "on" : ""}" type="button" data-action="toggle-provider" data-id="${esc(p.id)}" aria-label="启用网关"></button>
            </div>
            <div class="provider-url">${esc(p.base_url || "")}</div>
            <div class="provider-url" style="color:var(--teal)">${esc(gateway)}</div>
            <div class="provider-actions">
              <button class="btn btn-ghost btn-xs" type="button" data-action="copy" data-copy="${esc(gateway)}">复制网关地址</button>
              <button class="btn ${p.has_key ? "btn-ghost" : "btn-primary"} btn-xs" type="button" data-action="edit-provider" data-id="${esc(p.id)}">${p.has_key ? "配置" : "填 Key"}</button>
              <button class="btn btn-danger btn-xs" type="button" data-action="delete-provider" data-id="${esc(p.id)}">删除</button>
            </div>
          </div>`;
        }).join("")
      : `<div class="empty" style="padding:22px 0"><p class="empty-sub">还没有网关 Provider</p></div>`;

    return `
      <div class="card">
        <div class="card-head">
          <div><h3 class="card-title">平台与单价</h3><p class="card-sub">单价只用于估算费用，最终以平台账单为准</p></div>
          <button class="btn btn-primary btn-sm" type="button" data-action="add-platform">${icon("plus")}新增</button>
        </div>
        <div style="margin-top:8px">${platformHtml}</div>
      </div>

      <div class="section-head">
        <h3 class="section-title">接入平台</h3>
        <button class="section-action" type="button" data-action="add-provider">+ 添加 Provider</button>
      </div>
      <div class="card">
        <div class="card-head">
          <div><h3 class="card-title">平台连接</h3><p class="card-sub">填好 Key 并启用，就能在「对话」页直接使用；这里也是给其他软件用的网关地址</p></div>
          <span class="badge badge-api">Proxy</span>
        </div>
        <div style="margin-top:8px">${providerHtml}</div>
        <p class="form-help" style="margin-top:12px">用法：把工具里的 Base URL 改成上面复制的网关地址，API Key 填「设置 → API 接入」里的 app_token。Provider 的原始 Key 只保存在服务器，不会回传前端。</p>
      </div>

      <div class="card">
        <div class="card-head"><div><h3 class="card-title">手动补录</h3><p class="card-sub">官方 App 没有逐次用量接口</p></div><span class="badge badge-manual">Manual</span></div>
        <p class="form-help" style="margin-top:10px">ChatGPT、Claude、豆包等官方 App 的 token 用量不会暴露给其他 App。可以在「记一笔」里手动填，或从账单页复制总数。</p>
      </div>
    `;
  }

  function openPlatformModal(platform) {
    const editing = Boolean(platform);
    const p = platform || {
      name: "",
      color: "#5eead4",
      input_price: 0,
      output_price: 0,
      currency: state.settings?.currency || "CNY",
      enabled: true,
      note: "",
    };
    openModal({
      title: editing ? "编辑平台" : "新增平台",
      sub: "单价按每 100 万 tokens 填写，留 0 表示暂不估算",
      body: `<form id="modal-form">
        <div class="form-group"><label class="form-label">平台名称</label><input class="input" name="name" required maxlength="80" value="${esc(p.name)}" placeholder="例如 OpenAI" /></div>
        <div class="form-row">
          <div class="form-group"><label class="form-label">颜色</label><input class="input" type="color" name="color" value="${esc(p.color || "#5eead4")}" style="padding:6px;height:44px" /></div>
          <div class="form-group"><label class="form-label">币种</label><select class="select" name="currency"><option value="CNY" ${p.currency === "CNY" ? "selected" : ""}>CNY</option><option value="USD" ${p.currency === "USD" ? "selected" : ""}>USD</option></select></div>
        </div>
        <div class="form-row">
          <div class="form-group"><label class="form-label">输入单价 / 1M</label><input class="input" type="number" min="0" step="0.0001" name="input_price" value="${num(p.input_price)}" /></div>
          <div class="form-group"><label class="form-label">输出单价 / 1M</label><input class="input" type="number" min="0" step="0.0001" name="output_price" value="${num(p.output_price)}" /></div>
        </div>
        <div class="form-group"><label class="form-label">备注</label><input class="input" name="note" maxlength="200" value="${esc(p.note || "")}" placeholder="例如：参考价，按账单校准" /></div>
        <div class="form-group"><label class="form-label">状态</label><select class="select" name="enabled"><option value="true" ${p.enabled ? "selected" : ""}>启用</option><option value="false" ${!p.enabled ? "selected" : ""}>停用</option></select></div>
      </form>`,
      submitText: editing ? "保存修改" : "创建平台",
      onSubmit: async (fd) => {
        const body = {
          name: String(fd.get("name") || "").trim(),
          color: String(fd.get("color") || "#64748b"),
          input_price: num(fd.get("input_price")),
          output_price: num(fd.get("output_price")),
          currency: String(fd.get("currency") || "CNY"),
          enabled: String(fd.get("enabled")) === "true",
          note: String(fd.get("note") || "").trim(),
        };
        if (!body.name) throw new Error("平台名称不能为空");
        if (editing) await api(`/api/platforms/${encodeURIComponent(platform.id)}`, { method: "PUT", body });
        else await api("/api/platforms", { method: "POST", body });
        await loadAll();
        toast(editing ? "平台已更新" : "平台已创建", "success");
      },
    });
  }

  function openProviderModal(provider) {
    const editing = Boolean(provider);
    const p = provider || {
      name: "",
      platform_id: state.platforms[0]?.id || "other",
      base_url: "",
      enabled: true,
    };
    const platformOptions = state.platforms
      .map((item) => `<option value="${esc(item.id)}" ${p.platform_id === item.id ? "selected" : ""}>${esc(item.name)}</option>`)
      .join("");
    openModal({
      title: editing ? "配置 Provider" : "添加 Provider",
      sub: "上游需要支持 OpenAI 兼容接口（/chat/completions）",
      body: `<form id="modal-form">
        <div class="form-group"><label class="form-label">名称</label><input class="input" name="name" required maxlength="80" value="${esc(p.name)}" placeholder="例如 OpenAI" /></div>
        <div class="form-group"><label class="form-label">对应平台</label><select class="select" name="platform_id">${platformOptions}</select></div>
        <div class="form-group"><label class="form-label">上游 Base URL</label><input class="input" name="base_url" required value="${esc(p.base_url || "")}" placeholder="https://api.openai.com/v1" /></div>
        <div class="form-group"><label class="form-label">上游 API Key</label><input class="input" type="password" name="api_key" value="" placeholder="${editing ? "留空保持不变" : "sk-..."}" autocomplete="off" /></div>
        <div class="form-group"><label class="form-label">状态</label><select class="select" name="enabled"><option value="true" ${p.enabled ? "selected" : ""}>启用</option><option value="false" ${!p.enabled ? "selected" : ""}>停用</option></select></div>
        <p class="form-help">Key 只保存在服务器 data.json，不会回传前端。建议给这个部署设置访问口令。</p>
      </form>`,
      submitText: editing ? "保存配置" : "创建 Provider",
      onSubmit: async (fd) => {
        const body = {
          name: String(fd.get("name") || "").trim(),
          platform_id: String(fd.get("platform_id") || "other"),
          base_url: String(fd.get("base_url") || "").trim(),
          enabled: String(fd.get("enabled")) === "true",
        };
        const key = String(fd.get("api_key") || "").trim();
        if (key) body.api_key = key;
        if (!body.name) throw new Error("名称不能为空");
        if (!body.base_url) throw new Error("Base URL 不能为空");
        if (editing) await api(`/api/providers/${encodeURIComponent(provider.id)}`, { method: "PUT", body });
        else await api("/api/providers", { method: "POST", body });
        await loadAll();
        toast(editing ? "Provider 已更新" : "Provider 已创建", "success");
      },
    });
  }

  async function togglePlatform(id) {
    const platform = getPlatform(id);
    if (!platform) return;
    try {
      await api(`/api/platforms/${encodeURIComponent(id)}`, { method: "PUT", body: { enabled: !platform.enabled } });
      platform.enabled = !platform.enabled;
      renderView();
    } catch (err) {
      toast(err.message || "操作失败", "danger");
    }
  }

  async function toggleProvider(id) {
    const provider = state.providers.find((p) => p.id === id);
    if (!provider) return;
    try {
      await api(`/api/providers/${encodeURIComponent(id)}`, { method: "PUT", body: { enabled: !provider.enabled } });
      provider.enabled = !provider.enabled;
      renderView();
    } catch (err) {
      toast(err.message || "操作失败", "danger");
    }
  }

  async function deletePlatform(id) {
    const platform = getPlatform(id);
    if (!platform) return;
    const ok = await confirmModal("删除平台", `确定删除「${platform.name}」？已有记录的平台不能删除。`, "删除", true);
    if (!ok) return;
    try {
      await api(`/api/platforms/${encodeURIComponent(id)}`, { method: "DELETE" });
      await loadAll();
      toast("平台已删除", "success");
    } catch (err) {
      toast(err.message || "删除失败", "danger");
    }
  }

  async function deleteProvider(id) {
    const provider = state.providers.find((p) => p.id === id);
    if (!provider) return;
    const ok = await confirmModal("删除 Provider", `确定删除「${provider.name}」？网关地址会立即失效。`, "删除", true);
    if (!ok) return;
    try {
      await api(`/api/providers/${encodeURIComponent(id)}`, { method: "DELETE" });
      await loadAll();
      toast("Provider 已删除", "success");
    } catch (err) {
      toast(err.message || "删除失败", "danger");
    }
  }

  /* ---------------- settings ---------------- */

  // 本机模式能直连的上游（浏览器跨域允许）：其他平台必须走后端代理
  const LOCAL_DIRECT_OK = ["deepseek", "moonshot", "doubao", "qwen", "siliconflow"];

  function canDirectConnect(provider) {
    if (!isLocalMode()) return true;
    return LOCAL_DIRECT_OK.includes(String((provider && provider.platform_id) || ""));
  }

  function isLocalMode() {
    return Boolean(window.__tokenMeterLocal && window.__tokenMeterLocal.mode === "local");
  }

  function applyLocalMode(html) {
    if (!isLocalMode()) return html;
    const wrap = document.createElement("div");
    wrap.innerHTML = html;
    wrap.querySelectorAll("[data-local-hide]").forEach((el) => el.remove());
    const storage = wrap.querySelector("[data-local-storage]");
    if (storage) storage.textContent = "这台手机（本机）";
    const auto = wrap.querySelector("[data-local-auto]");
    if (auto) auto.textContent = "内置对话直连平台";
    const notice = document.createElement("div");
    notice.className = "card";
    notice.innerHTML = `<div class="card-head"><div><h3 class="card-title">本机模式</h3><p class="card-sub">数据只存在这台手机上</p></div><span class="badge badge-app">Local</span></div>
        <p class="form-help" style="margin-top:12px">记录和 API Key 都存在浏览器本机存储里，不上传任何服务器。清缓存或换手机之前，记得用下面的「导出 JSON」备份一份。</p>
        <p class="form-help">网关代理和抓包上报需要自建服务器，本机模式不提供；内置对话直接连平台，DeepSeek / Kimi / 豆包 / 通义 / 硅基流动 这类允许浏览器直连的平台可以直接用。</p>`;
    wrap.insertBefore(notice, wrap.firstChild);
    return wrap.innerHTML;
  }

  function renderSettings() {
    const s = state.settings;
    if (!s) return skeletonView();
    const origin = location.origin;
    const gatewayPattern = `${origin}/proxy/&lt;provider_id&gt;/v1`;
    const curl = `curl -X POST '${origin}/api/ingest' \\
  -H 'Content-Type: application/json' \\
  -H 'X-Ingest-Token: ${s.ingest_token}' \\
  -d '{"platform":"openai","model":"gpt-4o","prompt_tokens":1200,"completion_tokens":800}'`;
    const sdk = `from openai import OpenAI

client = OpenAI(
    base_url="${origin}/proxy/openai/v1",
    api_key="${s.app_token}",
)`;
    const providers = state.providers
      .map((p) => `<option value="${esc(p.id)}">${esc(p.name)}</option>`)
      .join("");

    const html = `
      <div class="card">
        <div class="card-head">
          <div><h3 class="card-title">访问安全</h3><p class="card-sub">建议设置口令，避免别人打开你的账本</p></div>
          <span class="badge ${s.has_password ? "badge-api" : ""}">${s.has_password ? "已保护" : "未保护"}</span>
        </div>
        <div class="setting-row">
          <div class="setting-main"><div class="setting-title">访问口令</div><div class="setting-sub">${s.has_password ? "已开启，打开账本需要输入口令" : "未开启，知道链接的人都能看到数据"}</div></div>
          <span class="setting-value">${s.has_password ? "已设置" : "无"}</span>
        </div>
        <div class="pill-row" style="margin-top:12px">
          <button class="btn btn-ghost btn-sm" type="button" data-action="set-password">${s.has_password ? "修改口令" : "设置口令"}</button>
          ${s.has_password ? '<button class="btn btn-danger btn-sm" type="button" data-action="clear-password">清除口令</button>' : ""}
        </div>
      </div>

      <div class="card">
        <div class="card-head"><div><h3 class="card-title">币种与预算</h3><p class="card-sub">汇总会按这里的币种折算</p></div><span class="badge">${esc(s.currency)}</span></div>
        <form id="settings-form" style="margin-top:14px">
          <input type="hidden" id="setting-currency" value="${esc(s.currency)}" />
          <div class="form-group">
            <label class="form-label">记账币种</label>
            <div class="segmented">
              <button class="segment ${s.currency === "CNY" ? "active" : ""}" type="button" data-action="set-currency" data-value="CNY">人民币 CNY</button>
              <button class="segment ${s.currency === "USD" ? "active" : ""}" type="button" data-action="set-currency" data-value="USD">美元 USD</button>
            </div>
          </div>
          <div class="form-row">
            <div class="form-group"><label class="form-label">USD → CNY 汇率</label><input class="input" id="setting-rate" type="number" min="0.01" step="0.01" value="${num(s.usd_to_cny)}" /></div>
            <div class="form-group"><label class="form-label">每月预算 <span class="label-hint">0 = 不设</span></label><input class="input" id="setting-budget" type="number" min="0" step="0.01" value="${num(s.monthly_budget)}" /></div>
          </div>
          <button class="btn btn-primary btn-block" type="submit">保存设置</button>
        </form>
      </div>

      <div class="card" data-local-hide>
        <div class="card-head"><div><h3 class="card-title">API 接入</h3><p class="card-sub">把 API 调用自动记进账本</p></div><span class="badge badge-api">Gateway</span></div>
        <div class="form-group" style="margin-top:14px">
          <label class="form-label">上报 Token <span class="label-hint">X-Ingest-Token</span></label>
          <div class="copy-row">
            <div class="copy-value">${esc(s.ingest_token)}</div>
            <button class="copy-btn" type="button" data-action="copy" data-copy="${esc(s.ingest_token)}">复制</button>
            <button class="copy-btn" type="button" data-action="regenerate-token" data-kind="ingest">重置</button>
          </div>
        </div>
        <div class="form-group">
          <label class="form-label">网关 API Key <span class="label-hint">app_token</span></label>
          <div class="copy-row">
            <div class="copy-value">${esc(s.app_token)}</div>
            <button class="copy-btn" type="button" data-action="copy" data-copy="${esc(s.app_token)}">复制</button>
            <button class="copy-btn" type="button" data-action="regenerate-token" data-kind="app">重置</button>
          </div>
        </div>
        <div class="form-group">
          <label class="form-label">网关 Base URL</label>
          <div class="copy-row">
            <div class="copy-value">${gatewayPattern}</div>
            <button class="copy-btn" type="button" data-action="copy" data-copy="${origin}/proxy/">复制前缀</button>
          </div>
          <p class="form-help">把 &lt;provider_id&gt; 换成「平台」页里 Provider 的 ID；完整地址可以直接在 Provider 卡片上复制。API Key 填上面的 app_token。</p>
        </div>
        <div class="form-group">
          <label class="form-label">Provider 快捷选择</label>
          <select class="select" id="gateway-provider-select">${providers || '<option value="">先在平台页添加 Provider</option>'}</select>
          <div class="copy-row" style="margin-top:8px">
            <div class="copy-value" id="gateway-preview">${state.providers[0] ? `${origin}/proxy/${esc(state.providers[0].id)}/v1` : "—"}</div>
            <button class="copy-btn" type="button" data-action="copy-selected-gateway">复制</button>
          </div>
        </div>
        <div class="form-group">
          <label class="form-label">curl 上报示例</label>
          <div class="code-block">${esc(curl)}</div>
        </div>
        <div class="form-group">
          <label class="form-label">OpenAI SDK 示例</label>
          <div class="code-block">${esc(sdk)}</div>
        </div>
      </div>

      <div class="card" data-local-hide>
        <div class="card-head"><div><h3 class="card-title">抓包接入</h3><p class="card-sub">不给 API Key 的客户端，从网络层抄用量</p></div><span class="badge badge-api">Capture</span></div>
        <p class="form-help" style="margin-top:12px">项目目录 <code>tools/capture/</code> 里有两个现成工具，都用上面这个上报 Token：</p>
        <div class="code-block">extension/   浏览器扩展，加载到 Chrome/Edge 即可，覆盖网页版 AI
mitm_addon.py  mitmproxy 插件，覆盖 App 和桌面客户端</div>
        <p class="form-help">响应里带 usage 记「抓包」（精确），没有就按字符估算并标「估算」，首页会显示估算占比。证书固定或禁代理的 App 抓不到。</p>
      </div>

      <div class="card">
        <div class="card-head"><div><h3 class="card-title">数据</h3><p class="card-sub">备份、迁移或清空</p></div><span class="badge badge-import">JSON / CSV</span></div>
        <div class="pill-row" style="margin-top:14px">
          <button class="btn btn-ghost btn-sm" type="button" data-action="export-csv">${icon("download")}导出 CSV</button>
          <button class="btn btn-ghost btn-sm" type="button" data-action="export-json">${icon("download")}导出 JSON</button>
          <button class="btn btn-ghost btn-sm" type="button" data-action="import-json">${icon("upload")}导入 JSON</button>
          <button class="btn btn-ghost btn-sm" type="button" data-action="import-csv">${icon("upload")}导入 CSV</button>
        </div>
        <button class="btn btn-danger btn-block btn-sm" type="button" data-action="clear-data" style="margin-top:12px">清空所有记录</button>
        <p class="form-help" style="margin-top:8px">导出的 JSON 不包含访问口令和上游 API Key，换设备后需要重新配置。</p>
      </div>

      <div class="card">
        <div class="card-head"><div><h3 class="card-title">安装到手机</h3><p class="card-sub">鸿蒙浏览器菜单 → 添加到桌面</p></div><span class="badge">PWA</span></div>
        <p class="form-help" style="margin-top:10px">安装后可以全屏打开，像原生 App 一样使用。首次打开需要联网，之后静态页面可离线加载。</p>
        <button class="btn btn-primary btn-block" type="button" data-action="install-app" style="margin-top:12px">${icon("download")}安装到桌面</button>
      </div>

      <div class="card">
        <div class="kv-list">
          <div class="kv-row"><span class="k">版本</span><span class="v">v1.3.0</span></div>
          <div class="kv-row"><span class="k">计量粒度</span><span class="v">平台 / 按天总账</span></div>
          <div class="kv-row"><span class="k">数据存储</span><span class="v" data-local-storage>服务器 data.json</span></div>
          <div class="kv-row"><span class="k">自动计量</span><span class="v" data-local-auto>OpenAI 兼容网关</span></div>
        </div>
        <p class="form-help" style="margin-top:10px">Token 数来自上游返回的 usage 或你手动录入；费用为估算，最终以各平台账单为准。</p>
      </div>
    `;
    return applyLocalMode(html);
  }

  async function handleSettings(event) {
    event.preventDefault();
    const currency = $("#setting-currency")?.value || "CNY";
    const rate = num($("#setting-rate")?.value);
    const budget = num($("#setting-budget")?.value);
    const btn = event.target.querySelector('button[type="submit"]');
    if (btn) btn.disabled = true;
    try {
      await api("/api/settings", {
        method: "PUT",
        body: { currency, usd_to_cny: rate, monthly_budget: budget },
      });
      await loadAll();
      toast("设置已保存", "success");
    } catch (err) {
      toast(err.message || "保存失败", "danger");
    } finally {
      if (btn) btn.disabled = false;
    }
  }

  function openPasswordModal() {
    openModal({
      title: state.settings?.has_password ? "修改访问口令" : "设置访问口令",
      sub: "设置后打开账本和调用 API 都需要这个口令",
      body: `<form id="modal-form">
        <div class="form-group"><label class="form-label">新口令</label><input class="input" name="password" type="password" minlength="4" required autocomplete="new-password" placeholder="至少 4 位" /></div>
        <div class="form-group"><label class="form-label">确认口令</label><input class="input" name="confirm" type="password" minlength="4" required autocomplete="new-password" placeholder="再输入一次" /></div>
        <p class="form-help">请记牢口令。忘记后只能修改服务器上的 data.json。</p>
      </form>`,
      submitText: "保存口令",
      onSubmit: async (fd) => {
        const password = String(fd.get("password") || "");
        const confirm = String(fd.get("confirm") || "");
        if (password.length < 4) throw new Error("口令至少 4 位");
        if (password !== confirm) throw new Error("两次输入的口令不一致");
        await api("/api/settings", { method: "PUT", body: { access_password: password } });
        state.token = password;
        localStorage.setItem("tm_access", password);
        await loadAll();
        toast("访问口令已设置", "success");
      },
    });
  }

  async function clearPassword() {
    const ok = await confirmModal("清除访问口令", "清除后，知道链接的人都能直接打开账本。确定继续？", "清除", true);
    if (!ok) return;
    try {
      await api("/api/settings", { method: "PUT", body: { clear_password: true } });
      state.token = "";
      localStorage.removeItem("tm_access");
      await loadAll();
      toast("访问口令已清除", "success");
    } catch (err) {
      toast(err.message || "操作失败", "danger");
    }
  }

  async function regenerateToken(kind) {
    const label = kind === "ingest" ? "上报 Token" : "网关 API Key";
    const ok = await confirmModal(`重置${label}`, "重置后旧值立即失效，需要同步更新调用方配置。确定继续？", "重置", true);
    if (!ok) return;
    try {
      const res = await api("/api/settings/regenerate-token", { method: "POST", body: { kind } });
      state.settings = res.settings;
      renderView();
      toast(`${label}已重置`, "success");
    } catch (err) {
      toast(err.message || "重置失败", "danger");
    }
  }

  async function clearData() {
    openModal({
      title: "清空所有记录",
      sub: "这会删除全部用量记录，平台和设置会保留。操作不可撤销。",
      body: `<form id="modal-form">
        <div class="form-group"><label class="form-label">输入 DELETE 确认</label><input class="input" name="confirm" required placeholder="DELETE" autocomplete="off" /></div>
      </form>`,
      submitText: "确认清空",
      danger: true,
      onSubmit: async (fd) => {
        const confirm = String(fd.get("confirm") || "").trim();
        if (confirm !== "DELETE") throw new Error("请输入 DELETE 确认");
        await api("/api/data", { method: "DELETE", body: { confirm } });
        await loadAll();
        toast("记录已清空", "success");
      },
    });
  }

  /* ---------------- record modal ---------------- */

  function openRecordModal(record) {
    if (!record) return;
    const platformOptions = state.platforms
      .map((p) => `<option value="${esc(p.id)}" ${record.platform_id === p.id ? "selected" : ""}>${esc(p.name)}</option>`)
      .join("");
    openModal({
      title: "编辑记录",
      sub: "修改后汇总会立即更新",
      body: `<form id="modal-form">
        <div class="form-row">
          <div class="form-group"><label class="form-label">平台</label><select class="select" name="platform_id">${platformOptions}</select></div>
          <div class="form-group"><label class="form-label">模型</label><input class="input" name="model" value="${esc(record.model || "")}" /></div>
        </div>
        <div class="form-group"><label class="form-label">发生时间</label><input class="input" type="datetime-local" name="occurred_at" value="${esc(toLocalInput(record.occurred_at))}" /></div>
        <div class="form-row">
          <div class="form-group"><label class="form-label">输入 tokens</label><input class="input" type="number" min="0" step="1" name="prompt_tokens" value="${num(record.prompt_tokens)}" /></div>
          <div class="form-group"><label class="form-label">输出 tokens</label><input class="input" type="number" min="0" step="1" name="completion_tokens" value="${num(record.completion_tokens)}" /></div>
        </div>
        <div class="form-group">
          <label class="form-label">费用 <button class="btn btn-ghost btn-xs" type="button" data-action="recalc-edit-cost">按单价重算</button></label>
          <input class="input" id="edit-cost" type="number" min="0" step="0.000001" name="cost" value="${num(record.cost)}" />
        </div>
        <div class="form-group"><label class="form-label">备注</label><input class="input" name="note" maxlength="120" value="${esc(record.note || "")}" /></div>
      </form>`,
      submitText: "保存修改",
      onSubmit: async (fd) => {
        const body = {
          platform_id: String(fd.get("platform_id") || "other"),
          model: String(fd.get("model") || "").trim(),
          prompt_tokens: num(fd.get("prompt_tokens")),
          completion_tokens: num(fd.get("completion_tokens")),
          cost: num(fd.get("cost")),
          occurred_at: String(fd.get("occurred_at") || nowLocalInput()),
          note: String(fd.get("note") || "").trim(),
        };
        await api(`/api/records/${encodeURIComponent(record.id)}`, { method: "PUT", body });
        await loadAll();
        if (state.tab === "records") await loadRecords(true);
        toast("记录已更新", "success");
      },
    });
  }

  async function deleteRecord(id) {
    const ok = await confirmModal("删除记录", "删除后无法恢复，确定继续？", "删除", true);
    if (!ok) return;
    try {
      await api(`/api/records/${encodeURIComponent(id)}`, { method: "DELETE" });
      await loadAll();
      if (state.tab === "records") await loadRecords(true);
      toast("记录已删除", "success");
    } catch (err) {
      toast(err.message || "删除失败", "danger");
    }
  }

  /* ---------------- export / import ---------------- */

  async function downloadFile(path, filename) {
    const res = await fetch(apiUrl(path), { headers: state.token ? { "X-Access-Token": state.token } : {} });
    if (!res.ok) throw new Error("导出失败");
    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1200);
  }

  async function exportCsv() {
    try {
      await downloadFile("/api/export.csv", "token-records.csv");
      toast("CSV 已导出", "success");
    } catch (err) {
      toast(err.message || "导出失败", "danger");
    }
  }

  async function exportJson() {
    try {
      await downloadFile("/api/export.json", "token-backup.json");
      toast("JSON 已导出", "success");
    } catch (err) {
      toast(err.message || "导出失败", "danger");
    }
  }

  function triggerFileInput(accept, handler) {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = accept;
    input.onchange = async () => {
      const file = input.files?.[0];
      if (!file) return;
      try {
        await handler(file);
      } catch (err) {
        toast(err.message || "导入失败", "danger");
      }
    };
    input.click();
  }

  function importJson() {
    triggerFileInput("application/json,.json", async (file) => {
      const text = await file.text();
      let data;
      try {
        data = JSON.parse(text);
      } catch {
        throw new Error("JSON 格式错误");
      }
      await api("/api/import.json", { method: "POST", body: { mode: "merge", data } });
      await loadAll();
      toast("JSON 已导入", "success");
    });
  }

  function parseCsv(text) {
    const rows = [];
    let row = [];
    let field = "";
    let inQuotes = false;
    for (let i = 0; i < text.length; i += 1) {
      const ch = text[i];
      if (inQuotes) {
        if (ch === '"') {
          if (text[i + 1] === '"') {
            field += '"';
            i += 1;
          } else {
            inQuotes = false;
          }
        } else {
          field += ch;
        }
      } else if (ch === '"') {
        inQuotes = true;
      } else if (ch === ",") {
        row.push(field);
        field = "";
      } else if (ch === "\n") {
        row.push(field);
        rows.push(row);
        row = [];
        field = "";
      } else if (ch !== "\r") {
        field += ch;
      }
    }
    if (field !== "" || row.length) {
      row.push(field);
      rows.push(row);
    }
    return rows.filter((r) => r.some((c) => String(c).trim() !== ""));
  }

  function importCsv() {
    triggerFileInput("text/csv,.csv", async (file) => {
      const text = await file.text();
      const rows = parseCsv(text);
      if (rows.length < 2) throw new Error("CSV 没有数据");
      const headers = rows[0].map((h) => String(h || "").replace(/^\uFEFF/, "").trim());
      const map = {};
      headers.forEach((header, index) => {
        const key = HEADER_MAP[header] || HEADER_MAP[header.toLowerCase()];
        if (key) map[key] = index;
      });
      if (map.platform_name === undefined && map.platform_id === undefined) {
        throw new Error("CSV 缺少「平台」列");
      }
      const items = [];
      for (let i = 1; i < rows.length; i += 1) {
        const row = rows[i];
        const get = (key) => (map[key] !== undefined ? String(row[map[key]] ?? "").trim() : "");
        const platformText = get("platform_name") || get("platform_id");
        const platform = state.platforms.find((p) => p.name === platformText || p.id === platformText)
          || state.platforms.find((p) => p.id === "other");
        const item = {
          platform_id: platform?.id || "other",
          model: get("model"),
          prompt_tokens: num(get("prompt_tokens")),
          completion_tokens: num(get("completion_tokens")),
          source: get("source") || "import",
          note: get("note"),
        };
        if (get("total_tokens")) item.total_tokens = num(get("total_tokens"));
        if (get("cost")) item.cost = num(get("cost"));
        if (get("currency")) item.currency = get("currency");
        if (get("occurred_at")) item.occurred_at = get("occurred_at");
        items.push(item);
      }
      const res = await api("/api/records/batch", { method: "POST", body: { items } });
      await loadAll();
      toast(`已导入 ${res.created || items.length} 条`, "success");
    });
  }

  /* ---------------- modal ---------------- */

  function clearModal() {
    const root = $("#modal-root");
    if (root) root.innerHTML = "";
  }

  function closeModal(result = false) {
    clearModal();
    if (modalResolve) {
      const resolve = modalResolve;
      modalResolve = null;
      resolve(result);
    }
  }

  function openModal({ title, sub = "", body, submitText = "保存", cancelText = "取消", danger = false, hideFooter = false, onSubmit }) {
    clearModal();
    const root = $("#modal-root");
    root.innerHTML = `<div class="modal-backdrop">
      <div class="modal" role="dialog" aria-modal="true" aria-label="${esc(title)}">
        <div class="modal-header">
          <div><h2 class="modal-title">${esc(title)}</h2>${sub ? `<p class="modal-sub">${esc(sub)}</p>` : ""}</div>
          <button class="modal-close" type="button" data-close-modal aria-label="关闭">${icon("x")}</button>
        </div>
        <div class="modal-body">${body}</div>
        ${hideFooter ? "" : `<div class="modal-footer">
          <button class="btn btn-ghost" type="button" data-close-modal>${esc(cancelText)}</button>
          <button class="btn ${danger ? "btn-danger" : "btn-primary"}" type="submit" form="modal-form">${esc(submitText)}</button>
        </div>`}
      </div>
    </div>`;
    const backdrop = root.querySelector(".modal-backdrop");
    backdrop.addEventListener("click", (event) => {
      if (event.target === backdrop) closeModal(false);
    });
    const form = root.querySelector("#modal-form");
    if (form && onSubmit) {
      form.addEventListener("submit", async (event) => {
        event.preventDefault();
        const submitBtn = root.querySelector('.modal-footer button[type="submit"]');
        if (submitBtn) submitBtn.disabled = true;
        try {
          const result = await onSubmit(new FormData(form), form);
          if (result !== false) closeModal(true);
        } catch (err) {
          toast(err.message || "操作失败", "danger");
        } finally {
          if (submitBtn) submitBtn.disabled = false;
        }
      });
    }
  }

  function confirmModal(title, message, confirmText = "确认", danger = true) {
    closeModal(false);
    return new Promise((resolve) => {
      modalResolve = resolve;
      openModal({
        title,
        sub: message,
        body: `<form id="modal-form"></form>`,
        submitText: confirmText,
        danger,
        onSubmit: async () => {
          const current = modalResolve;
          modalResolve = null;
          if (current) current(true);
        },
      });
    });
  }

  /* ---------------- install ---------------- */

  async function installApp() {
    if (state.installPrompt) {
      state.installPrompt.prompt();
      const choice = await state.installPrompt.userChoice.catch(() => null);
      state.installPrompt = null;
      toast(choice?.outcome === "accepted" ? "已开始安装" : "已取消安装");
      return;
    }
    toast("请用浏览器菜单 → 添加到桌面");
  }

  /* ---------------- events ---------------- */

  function bindEvents() {
    $("#auth-form")?.addEventListener("submit", async (event) => {
      event.preventDefault();
      const password = String($("#auth-password")?.value || "");
      const errorEl = $("#auth-error");
      try {
        const res = await api("/api/auth", { method: "POST", body: { password } });
        if (res.ok) {
          state.token = password;
          if (password) localStorage.setItem("tm_access", password);
          else localStorage.removeItem("tm_access");
          errorEl?.classList.add("hidden");
          await enterApp();
        }
      } catch (err) {
        if (errorEl) {
          errorEl.textContent = err.message || "口令错误";
          errorEl.classList.remove("hidden");
        }
      }
    });

    document.addEventListener("click", (event) => {
      const tab = event.target.closest("[data-tab]");
      if (tab) {
        switchTab(tab.dataset.tab);
        return;
      }
      const close = event.target.closest("[data-close-modal]");
      if (close) {
        closeModal(false);
        return;
      }
      const actionEl = event.target.closest("[data-action]");
      if (!actionEl) return;
      const action = actionEl.dataset.action;
      const id = actionEl.dataset.id;
      switch (action) {
        case "refresh":
          loadAll().then(() => toast("已刷新", "success")).catch((err) => toast(err.message, "danger"));
          break;
        case "goto-records":
          switchTab("records");
          break;
        case "goto-add":
          switchTab("add");
          break;
        case "goto-platforms":
          switchTab("platforms");
          break;
        case "chat-send":
          sendChat();
          break;
        case "chat-clear":
          state.chat.messages = [];
          state.chat.sending = false;
          state.chat.error = "";
          renderView();
          focusChatInput();
          break;
        case "chat-models":
          loadChatModels();
          break;
        case "range":
          state.filters.range = actionEl.dataset.value || "30d";
          renderView();
          loadRecords(true);
          break;
        case "load-more":
          loadRecords(false);
          break;
        case "quick-platform":
          if (state.addDraft) {
            state.addDraft.platform_id = id;
            renderView();
            updateCostPreview();
          }
          break;
        case "recalc-edit-cost": {
          const form = $("#modal-form");
          if (!form) break;
          const fd = new FormData(form);
          const platform = getPlatform(String(fd.get("platform_id") || ""));
          const costInput = $("#edit-cost");
          if (!platform || !costInput) break;
          const estimated = estimatePlatformCost(platform, num(fd.get("prompt_tokens")), num(fd.get("completion_tokens")));
          costInput.value = String(Number(estimated.toFixed(6)));
          toast(`已按单价重算：${money(estimated, platform.currency || "CNY")}`, "success");
          break;
        }
        case "edit-record": {
          const record = state.records.find((r) => r.id === id) || state.recent.find((r) => r.id === id);
          openRecordModal(record);
          break;
        }
        case "delete-record":
          deleteRecord(id);
          break;
        case "add-platform":
          openPlatformModal(null);
          break;
        case "edit-platform":
          openPlatformModal(getPlatform(id));
          break;
        case "delete-platform":
          deletePlatform(id);
          break;
        case "toggle-platform":
          togglePlatform(id);
          break;
        case "add-provider":
          openProviderModal(null);
          break;
        case "edit-provider":
          openProviderModal(state.providers.find((p) => p.id === id));
          break;
        case "delete-provider":
          deleteProvider(id);
          break;
        case "toggle-provider":
          toggleProvider(id);
          break;
        case "copy":
          copyText(actionEl.dataset.copy || "");
          break;
        case "copy-selected-gateway": {
          const select = $("#gateway-provider-select");
          if (!select || !select.value) {
            toast("先添加一个 Provider", "danger");
            break;
          }
          copyText(`${location.origin}/proxy/${select.value}/v1`);
          break;
        }
        case "regenerate-token":
          regenerateToken(actionEl.dataset.kind);
          break;
        case "set-password":
          openPasswordModal();
          break;
        case "clear-password":
          clearPassword();
          break;
        case "export-csv":
          exportCsv();
          break;
        case "export-json":
          exportJson();
          break;
        case "import-json":
          importJson();
          break;
        case "import-csv":
          importCsv();
          break;
        case "clear-data":
          clearData();
          break;
        case "install-app":
          installApp();
          break;
        case "set-currency": {
          const value = actionEl.dataset.value || "CNY";
          const hidden = $("#setting-currency");
          if (hidden) hidden.value = value;
          $$("[data-action='set-currency']").forEach((btn) => {
            btn.classList.toggle("active", btn.dataset.value === value);
          });
          break;
        }
        default:
          break;
      }
    });

    document.addEventListener("submit", (event) => {
      if (event.target.id === "add-record-form") {
        handleAddRecord(event);
      } else if (event.target.id === "settings-form") {
        handleSettings(event);
      }
    });

    document.addEventListener("input", (event) => {
      const target = event.target;
      if (target.closest("#add-record-form") && target.name) {
        if (!state.addDraft) state.addDraft = {};
        state.addDraft[target.name] = target.value;
      }
      if (["record-prompt", "record-completion", "record-cost"].includes(target.id)) {
        updateCostPreview();
      }
      if (target.id === "record-search") {
        clearTimeout(searchTimer);
        searchTimer = setTimeout(() => {
          state.filters.q = String(target.value || "").trim();
          loadRecords(true);
        }, 320);
      }
      if (target.id === "chat-model") {
        state.chat.model = String(target.value || "");
      }
      if (target.id === "chat-input") {
        target.style.height = "auto";
        target.style.height = `${Math.min(target.scrollHeight, 132)}px`;
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.target.id !== "chat-input") return;
      if (event.key !== "Enter" || event.shiftKey) return;
      event.preventDefault();
      sendChat();
    });

    document.addEventListener("change", (event) => {
      const target = event.target;
      if (target.id === "filter-platform") {
        state.filters.platform_id = target.value;
        loadRecords(true);
      }
      if (target.id === "record-platform") {
        if (state.addDraft) state.addDraft.platform_id = target.value;
        updateCostPreview();
      }
      if (target.id === "chat-provider") {
        const provider = getProvider(target.value);
        state.chat.providerId = target.value;
        state.chat.userPicked = true;
        const models = modelsForProvider(provider);
        state.chat.model = models[0] || "";
        const modelInput = $("#chat-model");
        if (modelInput) modelInput.value = state.chat.model;
        const list = $("#chat-model-list");
        if (list) list.innerHTML = models.map((m) => `<option value="${esc(m)}"></option>`).join("");
        const hint = $(".chat-hint");
        if (hint) {
          hint.textContent = provider?.has_key
            ? `每次调用自动记账 · ${provider.name}`
            : `未配置 Key · ${provider?.name || ""}`;
        }
      }
      if (target.id === "chat-stream") {
        state.chat.stream = Boolean(target.checked);
      }
      if (target.id === "gateway-provider-select") {
        const preview = $("#gateway-preview");
        if (preview) {
          preview.textContent = target.value
            ? `${location.origin}/proxy/${target.value}/v1`
            : "—";
        }
      }
    });

    window.addEventListener("beforeinstallprompt", (event) => {
      event.preventDefault();
      state.installPrompt = event;
      if (state.tab === "settings") renderView();
    });

    window.addEventListener("appinstalled", () => {
      state.installPrompt = null;
      toast("已安装到桌面", "success");
    });

    window.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeModal(false);
    });
  }

  async function copyText(text) {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      toast("已复制", "success");
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
        toast("已复制", "success");
      } catch {
        toast("复制失败，请长按手动复制", "danger");
      }
      ta.remove();
    }
  }

  async function init() {
    bindEvents();
    renderTabbar();
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    }
    try {
      const res = await api("/api/auth", { method: "POST", body: { password: state.token } });
      if (res.ok) {
        await enterApp();
      } else {
        showAuth();
      }
    } catch {
      state.token = "";
      localStorage.removeItem("tm_access");
      showAuth();
    }
  }

  document.addEventListener("DOMContentLoaded", init);
})();
