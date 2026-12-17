/* Token 账本 · 本地模式
 *
 * 作用：当页面被纯静态托管（没有 Python 后端）时，把 /api/* 请求就地实现，
 * 数据存本机 localStorage。部署了 app.py 的情况下会自动透传，行为不变。
 */
(function () {
  "use strict";

  const VERSION = "1.3.0";
  const LS_KEY = "tm_local_data_v1";
  const nativeFetch = window.fetch ? window.fetch.bind(window) : null;

  /* ---------------- 基础工具 ---------------- */

  const pad = (n) => String(n).padStart(2, "0");

  function isoOf(d) {
    const off = -d.getTimezoneOffset();
    const sign = off >= 0 ? "+" : "-";
    const abs = Math.abs(off);
    return (
      `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}` +
      `T${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}` +
      `${sign}${pad(Math.floor(abs / 60))}:${pad(abs % 60)}`
    );
  }

  const nowIso = () => isoOf(new Date());
  const dayKey = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

  function parseDt(value) {
    if (value === null || value === undefined || String(value).trim() === "") return new Date();
    let raw = String(value).trim();
    if (raw.endsWith("Z")) raw = raw.slice(0, -1) + "+00:00";
    let d = new Date(raw);
    if (isNaN(d.getTime())) {
      const m = raw.match(/^(\d{4})[-/](\d{1,2})[-/](\d{1,2})(?:[ T](\d{1,2}):(\d{2})(?::(\d{2}))?)?/);
      if (m) d = new Date(+m[1], +m[2] - 1, +m[3], +(m[4] || 0), +(m[5] || 0), +(m[6] || 0));
    }
    if (isNaN(d.getTime())) return new Date();
    return d;
  }

  function randomToken(prefix) {
    const bytes = new Uint8Array(18);
    if (window.crypto && window.crypto.getRandomValues) window.crypto.getRandomValues(bytes);
    else for (let i = 0; i < bytes.length; i++) bytes[i] = Math.floor(Math.random() * 256);
    let s = "";
    for (const b of bytes) s += ("0" + b.toString(16)).slice(-2);
    return prefix + s;
  }

  const uid = () => randomToken("");

  function num(v, fallback) {
    const n = Number(v);
    return Number.isFinite(n) ? n : fallback === undefined ? 0 : fallback;
  }

  function str(v, max) {
    const s = v === null || v === undefined ? "" : String(v);
    return max ? s.slice(0, max) : s;
  }

  /* ---------------- 默认数据 ---------------- */

  const DEFAULT_PLATFORMS = [
    { id: "openai", name: "OpenAI", color: "#10a37f", input_price: 2.5, output_price: 10.0, currency: "USD", enabled: true, note: "参考价：GPT-4o，请按账单校准" },
    { id: "anthropic", name: "Anthropic", color: "#d97757", input_price: 3.0, output_price: 15.0, currency: "USD", enabled: true, note: "参考价：Claude 3.5 Sonnet，请按账单校准" },
    { id: "gemini", name: "Gemini", color: "#4285f4", input_price: 1.25, output_price: 5.0, currency: "USD", enabled: true, note: "参考价：Gemini 1.5 Pro，请按账单校准" },
    { id: "deepseek", name: "DeepSeek", color: "#4d6bfe", input_price: 0.0, output_price: 0.0, currency: "CNY", enabled: true, note: "请填写实际单价" },
    { id: "doubao", name: "豆包 / 火山方舟", color: "#3370ff", input_price: 0.0, output_price: 0.0, currency: "CNY", enabled: true, note: "请填写实际单价" },
    { id: "qwen", name: "通义千问 / 百炼", color: "#615ced", input_price: 0.0, output_price: 0.0, currency: "CNY", enabled: true, note: "请填写实际单价" },
    { id: "qianfan", name: "百度千帆", color: "#2932e1", input_price: 0.0, output_price: 0.0, currency: "CNY", enabled: true, note: "请填写实际单价" },
    { id: "coze", name: "Coze", color: "#7c3aed", input_price: 0.0, output_price: 0.0, currency: "CNY", enabled: true, note: "请填写实际单价" },
    { id: "moonshot", name: "Moonshot / Kimi", color: "#111827", input_price: 0.0, output_price: 0.0, currency: "CNY", enabled: true, note: "请填写实际单价" },
    { id: "zhipu", name: "智谱 GLM", color: "#2563eb", input_price: 0.0, output_price: 0.0, currency: "CNY", enabled: true, note: "请填写实际单价" },
    { id: "siliconflow", name: "SiliconFlow", color: "#06b6d4", input_price: 0.0, output_price: 0.0, currency: "CNY", enabled: true, note: "请填写实际单价" },
    { id: "openrouter", name: "OpenRouter", color: "#6366f1", input_price: 0.0, output_price: 0.0, currency: "USD", enabled: true, note: "请填写实际单价" },
    { id: "other", name: "其他", color: "#64748b", input_price: 0.0, output_price: 0.0, currency: "CNY", enabled: true, note: "" },
  ];

  const DEFAULT_PROVIDERS = [
    { id: "openai", name: "OpenAI", platform_id: "openai", base_url: "https://api.openai.com/v1", api_key: "", enabled: false },
    { id: "deepseek", name: "DeepSeek", platform_id: "deepseek", base_url: "https://api.deepseek.com/v1", api_key: "", enabled: false },
    { id: "doubao", name: "豆包 / 火山方舟", platform_id: "doubao", base_url: "https://ark.cn-beijing.volces.com/api/v3", api_key: "", enabled: false },
    { id: "qwen", name: "通义千问 / 百炼", platform_id: "qwen", base_url: "https://dashscope.aliyuncs.com/compatible-mode/v1", api_key: "", enabled: false },
    { id: "moonshot", name: "Moonshot / Kimi", platform_id: "moonshot", base_url: "https://api.moonshot.cn/v1", api_key: "", enabled: false },
    { id: "zhipu", name: "智谱 GLM", platform_id: "zhipu", base_url: "https://open.bigmodel.cn/api/paas/v4", api_key: "", enabled: false },
    { id: "siliconflow", name: "SiliconFlow", platform_id: "siliconflow", base_url: "https://api.siliconflow.cn/v1", api_key: "", enabled: false },
    { id: "openrouter", name: "OpenRouter", platform_id: "openrouter", base_url: "https://openrouter.ai/api/v1", api_key: "", enabled: false },
  ];

  const clone = (v) => JSON.parse(JSON.stringify(v));

  function defaultData() {
    return {
      version: 1,
      settings: {
        currency: "CNY",
        usd_to_cny: 7.2,
        monthly_budget: 0,
        access_password_hash: "",
        ingest_token: randomToken("tm_ing_"),
        app_token: randomToken("tm_app_"),
        created_at: nowIso(),
      },
      platforms: clone(DEFAULT_PLATFORMS),
      providers: clone(DEFAULT_PROVIDERS),
      records: [],
    };
  }

  function ensureShape(data) {
    if (!data || typeof data !== "object") return defaultData();
    if (!data.settings || typeof data.settings !== "object") data.settings = {};
    if (!Array.isArray(data.platforms)) data.platforms = [];
    if (!Array.isArray(data.providers)) data.providers = [];
    if (!Array.isArray(data.records)) data.records = [];
    const s = data.settings;
    if (!s.currency) s.currency = "CNY";
    if (s.usd_to_cny === undefined) s.usd_to_cny = 7.2;
    if (s.monthly_budget === undefined) s.monthly_budget = 0;
    if (s.access_password_hash === undefined) s.access_password_hash = "";
    if (!s.ingest_token) s.ingest_token = randomToken("tm_ing_");
    if (!s.app_token) s.app_token = randomToken("tm_app_");
    if (!s.created_at) s.created_at = nowIso();
    if (!data.platforms.length) data.platforms = clone(DEFAULT_PLATFORMS);
    if (!data.providers.length) data.providers = clone(DEFAULT_PROVIDERS);
    if (!data.platforms.some((p) => p.id === "other")) data.platforms.push(clone(DEFAULT_PLATFORMS[DEFAULT_PLATFORMS.length - 1]));
    return data;
  }

  function loadData() {
    try {
      const raw = localStorage.getItem(LS_KEY);
      if (!raw) {
        const d = defaultData();
        saveData(d);
        return d;
      }
      return ensureShape(JSON.parse(raw));
    } catch (err) {
      console.warn("[token-meter] 本地数据读取失败，已重置", err);
      const d = defaultData();
      saveData(d);
      return d;
    }
  }

  function saveData(data) {
    try {
      localStorage.setItem(LS_KEY, JSON.stringify(data));
      return true;
    } catch (err) {
      console.warn("[token-meter] 本地数据保存失败（可能空间不足）", err);
      return false;
    }
  }

  /* ---------------- 业务计算 ---------------- */

  function findPlatform(data, key) {
    const text = str(key).trim();
    let hit = data.platforms.find((p) => p.id === text);
    if (hit) return hit;
    hit = data.platforms.find((p) => p.name === text);
    if (hit) return hit;
    const lower = text.toLowerCase();
    hit = data.platforms.find((p) => str(p.id).toLowerCase() === lower || str(p.name).toLowerCase() === lower);
    if (hit) return hit;
    return data.platforms.find((p) => p.id === "other") || data.platforms[data.platforms.length - 1];
  }

  const findProvider = (data, id) => data.providers.find((p) => p.id === id) || null;

  function calcCost(platform, promptTokens, completionTokens) {
    const inPrice = num(platform.input_price);
    const outPrice = num(platform.output_price);
    return Math.round(((promptTokens / 1e6) * inPrice + (completionTokens / 1e6) * outPrice) * 1e6) / 1e6;
  }

  function toAppCurrency(amount, currency, settings) {
    const value = num(amount);
    const from = str(currency || settings.currency || "CNY").toUpperCase();
    const to = str(settings.currency || "CNY").toUpperCase();
    if (from === to) return value;
    const rate = num(settings.usd_to_cny, 7.2) || 7.2;
    if (from === "USD" && to === "CNY") return value * rate;
    if (from === "CNY" && to === "USD") return rate ? value / rate : value;
    return value;
  }

  function normalizeRecord(data, payload) {
    const platform = findPlatform(data, payload.platform_id || payload.platform || payload.platform_name);
    const prompt = Math.max(0, Math.trunc(num(payload.prompt_tokens)));
    const completion = Math.max(0, Math.trunc(num(payload.completion_tokens)));
    let total = payload.total_tokens === undefined || payload.total_tokens === null ? prompt + completion : Math.max(0, Math.trunc(num(payload.total_tokens)));
    if (total < prompt + completion) total = prompt + completion;
    const currency = str(payload.currency || platform.currency || data.settings.currency || "CNY").toUpperCase();
    const cost = payload.cost === undefined || payload.cost === null ? calcCost(platform, prompt, completion) : Math.max(0, num(payload.cost));
    let precision = str(payload.precision || "exact").trim().toLowerCase();
    if (precision !== "exact" && precision !== "estimate") precision = "exact";
    return {
      id: uid(),
      platform_id: platform.id || "other",
      platform_name: platform.name || "其他",
      model: str(payload.model).trim().slice(0, 120),
      prompt_tokens: prompt,
      completion_tokens: completion,
      total_tokens: total,
      cost: Math.round(cost * 1e6) / 1e6,
      currency,
      occurred_at: isoOf(parseDt(payload.occurred_at)),
      source: str(payload.source || "manual").trim().slice(0, 32) || "manual",
      precision,
      note: str(payload.note).trim().slice(0, 500),
      created_at: nowIso(),
    };
  }

  function summarize(data, days) {
    const settings = data.settings;
    const span = Math.max(1, Math.min(Math.trunc(num(days, 30)) || 30, 3650));
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const start = new Date(today);
    start.setDate(start.getDate() - (span - 1));

    const rows = data.records.map((r) => ({ r, d: parseDt(r.occurred_at) }));
    const dayOf = (d) => {
      const x = new Date(d);
      x.setHours(0, 0, 0, 0);
      return x.getTime();
    };

    function aggregate(items) {
      return {
        tokens: items.reduce((a, r) => a + Math.trunc(num(r.total_tokens)), 0),
        prompt_tokens: items.reduce((a, r) => a + Math.trunc(num(r.prompt_tokens)), 0),
        completion_tokens: items.reduce((a, r) => a + Math.trunc(num(r.completion_tokens)), 0),
        cost: Math.round(items.reduce((a, r) => a + toAppCurrency(r.cost, r.currency, settings), 0) * 1e4) / 1e4,
        requests: items.length,
      };
    }

    const todayTs = dayOf(today);
    const weekStart = new Date(today);
    weekStart.setDate(weekStart.getDate() - ((weekStart.getDay() + 6) % 7));
    const weekTs = dayOf(weekStart);
    const startTs = dayOf(start);

    const todayItems = rows.filter((x) => dayOf(x.d) === todayTs).map((x) => x.r);
    const weekItems = rows.filter((x) => dayOf(x.d) >= weekTs && dayOf(x.d) <= todayTs).map((x) => x.r);
    const monthItems = rows
      .filter((x) => x.d.getFullYear() === today.getFullYear() && x.d.getMonth() === today.getMonth())
      .map((x) => x.r);
    const allItems = rows.map((x) => x.r);
    const rangeItems = rows.filter((x) => dayOf(x.d) >= startTs && dayOf(x.d) <= todayTs).map((x) => x.r);

    const colors = {};
    data.platforms.forEach((p) => (colors[p.id] = p.color || "#64748b"));
    const platformMap = new Map();
    rangeItems.forEach((r) => {
      const key = r.platform_id || "other";
      if (!platformMap.has(key)) {
        platformMap.set(key, {
          platform_id: key,
          platform_name: r.platform_name || key,
          color: colors[key] || "#64748b",
          tokens: 0,
          prompt_tokens: 0,
          completion_tokens: 0,
          cost: 0,
          requests: 0,
        });
      }
      const item = platformMap.get(key);
      item.tokens += Math.trunc(num(r.total_tokens));
      item.prompt_tokens += Math.trunc(num(r.prompt_tokens));
      item.completion_tokens += Math.trunc(num(r.completion_tokens));
      item.cost += toAppCurrency(r.cost, r.currency, settings);
      item.requests += 1;
    });
    const byPlatform = Array.from(platformMap.values()).sort((a, b) => b.tokens - a.tokens);
    const platformTotal = byPlatform.reduce((a, p) => a + p.tokens, 0);
    byPlatform.forEach((p) => {
      p.cost = Math.round(p.cost * 1e4) / 1e4;
      p.share = Math.round((p.tokens / Math.max(1, platformTotal)) * 1000) / 10;
    });

    const byDay = [];
    for (let i = 0; i < span; i++) {
      const d = new Date(start);
      d.setDate(d.getDate() + i);
      const ts = dayOf(d);
      const item = aggregate(rows.filter((x) => dayOf(x.d) === ts).map((x) => x.r));
      item.date = dayKey(d);
      byDay.push(item);
    }

    const modelMap = new Map();
    rangeItems.forEach((r) => {
      const model = r.model || "未填模型";
      if (!modelMap.has(model)) modelMap.set(model, { model, tokens: 0, cost: 0, requests: 0 });
      const item = modelMap.get(model);
      item.tokens += Math.trunc(num(r.total_tokens));
      item.cost += toAppCurrency(r.cost, r.currency, settings);
      item.requests += 1;
    });
    const byModel = Array.from(modelMap.values())
      .sort((a, b) => b.tokens - a.tokens)
      .slice(0, 8);
    byModel.forEach((m) => (m.cost = Math.round(m.cost * 1e4) / 1e4));

    const estimatedItems = rangeItems.filter((r) => str(r.precision || "exact") === "estimate");
    const estimatedTokens = estimatedItems.reduce((a, r) => a + Math.trunc(num(r.total_tokens)), 0);

    const rangeAgg = aggregate(rangeItems);
    const monthCost = aggregate(monthItems).cost;
    const budget = num(settings.monthly_budget);

    return {
      generated_at: nowIso(),
      days: span,
      today: aggregate(todayItems),
      week: aggregate(weekItems),
      month: aggregate(monthItems),
      all: aggregate(allItems),
      range: rangeAgg,
      by_platform: byPlatform,
      by_day: byDay,
      by_model: byModel,
      estimated: {
        requests: estimatedItems.length,
        tokens: estimatedTokens,
        share: Math.round((estimatedTokens / Math.max(1, rangeAgg.tokens)) * 1000) / 10,
      },
      budget: {
        monthly: budget,
        used: monthCost,
        percent: budget > 0 ? Math.round((monthCost / budget) * 1000) / 10 : 0,
        remaining: budget > 0 ? Math.round(Math.max(0, budget - monthCost) * 1e4) / 1e4 : 0,
      },
    };
  }

  function maskSecret(value) {
    const s = str(value);
    if (!s) return "";
    if (s.length <= 8) return "••••";
    return s.slice(0, 4) + "••••" + s.slice(-4);
  }

  function publicSettings(data) {
    const settings = Object.assign({}, data.settings);
    delete settings.access_password_hash;
    settings.has_password = Boolean(data.settings.access_password_hash);
    return settings;
  }

  function publicProvider(provider) {
    const item = Object.assign({}, provider);
    const key = str(item.api_key);
    delete item.api_key;
    item.has_key = Boolean(key);
    item.api_key_masked = maskSecret(key);
    return item;
  }

  /* ---------------- token 估算 ---------------- */

  const CJK_RE = /[\u3400-\u4dbf\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]/g;

  function estimateTokens(text) {
    const s = str(text);
    if (!s) return 0;
    const cjk = (s.match(CJK_RE) || []).length;
    const other = s.length - cjk;
    return Math.max(1, Math.round(cjk + other / 4));
  }

  function messageText(messages) {
    return messages.map((m) => (typeof m.content === "string" ? m.content : JSON.stringify(m.content))).join("\n");
  }

  /* ---------------- HTTP 响应 ---------------- */

  function jsonResponse(status, payload) {
    return new Response(JSON.stringify(payload), {
      status,
      headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
    });
  }

  const okJson = (payload) => jsonResponse(200, payload);
  const fail = (status, detail) => jsonResponse(status, { detail });

  function textResponse(text, contentType, filename) {
    const headers = { "content-type": contentType, "cache-control": "no-store" };
    if (filename) headers["content-disposition"] = `attachment; filename="${filename}"`;
    return new Response(text, { status: 200, headers });
  }

  function csvCell(value) {
    const s = str(value);
    return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  }

  /* ---------------- 路由 ---------------- */

  function handleApi(method, pathname, search, body, headers) {
    const data = loadData();
    const q = search || new URLSearchParams();

    if (pathname === "/api/health") return okJson({ ok: true, version: VERSION, mode: "local", time: nowIso() });
    if (pathname === "/api/auth") return okJson({ ok: true, required: false });

    if (pathname === "/api/state") {
      const records = data.records
        .slice()
        .sort((a, b) => str(b.occurred_at).localeCompare(str(a.occurred_at)) || str(b.created_at).localeCompare(str(a.created_at)));
      return okJson({
        settings: publicSettings(data),
        platforms: data.platforms,
        providers: data.providers.map(publicProvider),
        summary: summarize(data, num(q.get("days"), 30)),
        recent: records.slice(0, 8),
      });
    }

    if (pathname === "/api/summary") return okJson(summarize(data, num(q.get("days"), 30)));

    if (pathname === "/api/records" && method === "GET") {
      let items = data.records.slice();
      const platformId = q.get("platform_id");
      if (platformId) items = items.filter((r) => r.platform_id === platformId);
      const from = q.get("date_from");
      if (from) {
        const ts = parseDt(from).setHours(0, 0, 0, 0);
        items = items.filter((r) => parseDt(r.occurred_at).setHours(0, 0, 0, 0) >= ts);
      }
      const to = q.get("date_to");
      if (to) {
        const ts = parseDt(to).setHours(0, 0, 0, 0);
        items = items.filter((r) => parseDt(r.occurred_at).setHours(0, 0, 0, 0) <= ts);
      }
      const needle = str(q.get("q")).trim().toLowerCase();
      if (needle) {
        items = items.filter(
          (r) =>
            str(r.model).toLowerCase().includes(needle) ||
            str(r.platform_name).toLowerCase().includes(needle) ||
            str(r.note).toLowerCase().includes(needle)
        );
      }
      items.sort((a, b) => str(b.occurred_at).localeCompare(str(a.occurred_at)) || str(b.created_at).localeCompare(str(a.created_at)));
      const total = items.length;
      const limit = Math.max(1, Math.min(Math.trunc(num(q.get("limit"), 50)) || 50, 500));
      const offset = Math.max(0, Math.trunc(num(q.get("offset"), 0)));
      return okJson({ items: items.slice(offset, offset + limit), total, limit, offset });
    }

    if (pathname === "/api/records" && method === "POST") {
      const record = normalizeRecord(data, body || {});
      data.records.push(record);
      saveData(data);
      return okJson({ ok: true, record });
    }

    if (pathname === "/api/records/batch" && method === "POST") {
      const items = (body && (body.items || body.records)) || [];
      if (!Array.isArray(items)) return fail(400, "items 必须是数组");
      const created = items.slice(0, 5000).filter((x) => x && typeof x === "object").map((x) => normalizeRecord(data, x));
      data.records.push(...created);
      saveData(data);
      return okJson({ ok: true, created: created.length });
    }

    let m = pathname.match(/^\/api\/records\/([^/]+)$/);
    if (m) {
      const id = decodeURIComponent(m[1]);
      const record = data.records.find((r) => r.id === id);
      if (method === "GET") return record ? okJson({ record }) : fail(404, "记录不存在");
      if (method === "DELETE") {
        if (!record) return fail(404, "记录不存在");
        data.records = data.records.filter((r) => r.id !== id);
        saveData(data);
        return okJson({ ok: true });
      }
      if (method === "PUT") {
        if (!record) return fail(404, "记录不存在");
        const changes = body || {};
        if (changes.platform_id) {
          const platform = findPlatform(data, changes.platform_id);
          record.platform_id = platform.id || "other";
          record.platform_name = platform.name || "其他";
        }
        ["model", "source", "note", "currency"].forEach((key) => {
          if (changes[key] !== undefined && changes[key] !== null) record[key] = str(changes[key]).slice(0, key === "note" ? 500 : 120);
        });
        ["prompt_tokens", "completion_tokens"].forEach((key) => {
          if (changes[key] !== undefined && changes[key] !== null) record[key] = Math.max(0, Math.trunc(num(changes[key])));
        });
        if (changes.total_tokens !== undefined && changes.total_tokens !== null) {
          record.total_tokens = Math.max(0, Math.trunc(num(changes.total_tokens)));
        } else {
          record.total_tokens = Math.trunc(num(record.prompt_tokens)) + Math.trunc(num(record.completion_tokens));
        }
        if (record.total_tokens < Math.trunc(num(record.prompt_tokens)) + Math.trunc(num(record.completion_tokens))) {
          record.total_tokens = Math.trunc(num(record.prompt_tokens)) + Math.trunc(num(record.completion_tokens));
        }
        if (changes.cost !== undefined && changes.cost !== null) record.cost = Math.round(Math.max(0, num(changes.cost)) * 1e6) / 1e6;
        if (changes.occurred_at) record.occurred_at = isoOf(parseDt(changes.occurred_at));
        saveData(data);
        return okJson({ ok: true, record });
      }
    }

    if (pathname === "/api/platforms") {
      if (method === "GET") return okJson({ items: data.platforms });
      if (method === "POST") {
        const payload = body || {};
        const name = str(payload.name).trim();
        if (!name) return fail(422, "平台名称不能为空");
        let id = name.toLowerCase().replace(/[^a-z0-9_-]+/g, "-").replace(/^-+|-+$/g, "") || uid().slice(0, 8);
        const base = id;
        let suffix = 2;
        while (data.platforms.some((p) => p.id === id)) id = `${base}-${suffix++}`;
        const platform = {
          id,
          name: name.slice(0, 80),
          color: str(payload.color) || "#64748b",
          input_price: Math.max(0, num(payload.input_price)),
          output_price: Math.max(0, num(payload.output_price)),
          currency: str(payload.currency || "CNY").toUpperCase(),
          enabled: payload.enabled !== false,
          note: str(payload.note).trim().slice(0, 200),
        };
        data.platforms.push(platform);
        saveData(data);
        return okJson({ ok: true, platform });
      }
    }

    m = pathname.match(/^\/api\/platforms\/([^/]+)$/);
    if (m) {
      const id = decodeURIComponent(m[1]);
      const platform = data.platforms.find((p) => p.id === id);
      if (!platform) return fail(404, "平台不存在");
      if (method === "PUT") {
        const changes = body || {};
        ["name", "color", "currency", "note"].forEach((key) => {
          if (changes[key] !== undefined && changes[key] !== null) platform[key] = str(changes[key]).trim().slice(0, 200);
        });
        ["input_price", "output_price"].forEach((key) => {
          if (changes[key] !== undefined && changes[key] !== null) platform[key] = Math.max(0, num(changes[key]));
        });
        if (changes.enabled !== undefined && changes.enabled !== null) platform.enabled = Boolean(changes.enabled);
        saveData(data);
        return okJson({ ok: true, platform });
      }
      if (method === "DELETE") {
        if (id === "other") return fail(400, "默认平台不能删除");
        if (data.records.some((r) => r.platform_id === id)) return fail(400, "该平台已有记录，不能删除");
        data.platforms = data.platforms.filter((p) => p.id !== id);
        saveData(data);
        return okJson({ ok: true });
      }
    }

    if (pathname === "/api/providers") {
      if (method === "GET") return okJson({ items: data.providers.map(publicProvider) });
      if (method === "POST") {
        const payload = body || {};
        const name = str(payload.name).trim();
        const baseUrl = normalizeBaseUrl(payload.base_url);
        if (!name) return fail(422, "名称不能为空");
        if (!baseUrl) return fail(400, "Base URL 不能为空");
        let id = name.toLowerCase().replace(/[^a-z0-9_-]+/g, "-").replace(/^-+|-+$/g, "") || uid().slice(0, 8);
        const base = id;
        let suffix = 2;
        while (data.providers.some((p) => p.id === id)) id = `${base}-${suffix++}`;
        const provider = {
          id,
          name: name.slice(0, 80),
          platform_id: str(payload.platform_id) || "other",
          base_url: baseUrl,
          api_key: str(payload.api_key).trim(),
          enabled: payload.enabled !== false,
        };
        data.providers.push(provider);
        saveData(data);
        return okJson({ ok: true, provider: publicProvider(provider) });
      }
    }

    m = pathname.match(/^\/api\/providers\/([^/]+)\/models$/);
    if (m) return providerModels(data, decodeURIComponent(m[1]));

    m = pathname.match(/^\/api\/providers\/([^/]+)$/);
    if (m) {
      const id = decodeURIComponent(m[1]);
      const provider = findProvider(data, id);
      if (!provider) return fail(404, "Provider 不存在");
      if (method === "PUT") {
        const changes = body || {};
        ["name", "platform_id"].forEach((key) => {
          if (changes[key] !== undefined && changes[key] !== null) provider[key] = str(changes[key]).trim().slice(0, 120);
        });
        if (changes.base_url) {
          const url = normalizeBaseUrl(changes.base_url);
          if (!url) return fail(400, "Base URL 不能为空");
          provider.base_url = url;
        }
        let keyFilled = false;
        if (changes.clear_key) {
          provider.api_key = "";
        } else if (changes.api_key) {
          provider.api_key = str(changes.api_key).trim();
          keyFilled = Boolean(provider.api_key);
        }
        if (changes.enabled !== undefined && changes.enabled !== null) provider.enabled = Boolean(changes.enabled);
        else if (keyFilled && !provider.enabled) provider.enabled = true;
        saveData(data);
        return okJson({ ok: true, provider: publicProvider(provider) });
      }
      if (method === "DELETE") {
        data.providers = data.providers.filter((p) => p.id !== id);
        saveData(data);
        return okJson({ ok: true });
      }
    }

    if (pathname === "/api/settings") {
      if (method === "GET") return okJson(publicSettings(data));
      if (method === "PUT") {
        const changes = body || {};
        if (changes.currency) {
          const currency = str(changes.currency).toUpperCase();
          if (currency !== "CNY" && currency !== "USD") return fail(400, "币种只支持 CNY 或 USD");
          data.settings.currency = currency;
        }
        if (changes.usd_to_cny !== undefined && changes.usd_to_cny !== null) data.settings.usd_to_cny = Math.max(0.01, num(changes.usd_to_cny));
        if (changes.monthly_budget !== undefined && changes.monthly_budget !== null) data.settings.monthly_budget = Math.max(0, num(changes.monthly_budget));
        if (changes.clear_password) data.settings.access_password_hash = "";
        else if (changes.access_password) data.settings.access_password_hash = "local";
        saveData(data);
        return okJson({ ok: true, settings: publicSettings(data) });
      }
    }

    if (pathname === "/api/settings/regenerate-token" && method === "POST") {
      const kind = str((body || {}).kind).trim();
      if (kind === "ingest") data.settings.ingest_token = randomToken("tm_ing_");
      else if (kind === "app") data.settings.app_token = randomToken("tm_app_");
      else return fail(400, "kind 必须是 ingest 或 app");
      saveData(data);
      return okJson({ ok: true, settings: publicSettings(data) });
    }

    if (pathname === "/api/export.csv") {
      const rows = data.records.slice().sort((a, b) => str(b.occurred_at).localeCompare(str(a.occurred_at)));
      const lines = [["时间", "平台", "模型", "输入tokens", "输出tokens", "总tokens", "费用", "币种", "来源", "备注"].map(csvCell).join(",")];
      rows.forEach((r) => {
        lines.push(
          [
            r.occurred_at,
            r.platform_name,
            r.model,
            r.prompt_tokens,
            r.completion_tokens,
            r.total_tokens,
            r.cost,
            r.currency,
            r.source,
            r.note,
          ]
            .map(csvCell)
            .join(",")
        );
      });
      return textResponse("\ufeff" + lines.join("\r\n"), "text/csv; charset=utf-8", "token-records.csv");
    }

    if (pathname === "/api/export.json") {
      const payload = {
        version: data.version || 1,
        exported_at: nowIso(),
        settings: {
          currency: data.settings.currency,
          usd_to_cny: data.settings.usd_to_cny,
          monthly_budget: data.settings.monthly_budget,
        },
        platforms: data.platforms,
        providers: data.providers.map((p) => ({
          id: p.id,
          name: p.name,
          platform_id: p.platform_id,
          base_url: p.base_url,
          enabled: Boolean(p.enabled),
        })),
        records: data.records,
      };
      return textResponse(JSON.stringify(payload, null, 2), "application/json; charset=utf-8", "token-backup.json");
    }

    if (pathname === "/api/import.json" && method === "POST") {
      const payload = body || {};
      const mode = str(payload.mode || "merge").toLowerCase();
      const imported = payload.data;
      if (!imported || typeof imported !== "object") return fail(400, "data 必须是 JSON 对象");
      if (mode === "replace") {
        data.records = [];
        data.platforms = [];
        data.providers = [];
      }
      (imported.platforms || []).forEach((p) => {
        if (!p || typeof p !== "object" || !p.name) return;
        const id = str(p.id) || str(p.name).toLowerCase().replace(/[^a-z0-9_-]+/g, "-").replace(/^-+|-+$/g, "") || uid().slice(0, 8);
        const item = {
          id,
          name: str(p.name).slice(0, 80),
          color: str(p.color || "#64748b").slice(0, 20),
          input_price: Math.max(0, num(p.input_price)),
          output_price: Math.max(0, num(p.output_price)),
          currency: str(p.currency || "CNY").toUpperCase(),
          enabled: p.enabled !== false,
          note: str(p.note).slice(0, 200),
        };
        const existing = data.platforms.find((x) => x.id === id);
        if (existing) Object.assign(existing, item);
        else data.platforms.push(item);
      });
      (imported.providers || []).forEach((p) => {
        if (!p || typeof p !== "object" || !p.name) return;
        const id = str(p.id) || str(p.name).toLowerCase().replace(/[^a-z0-9_-]+/g, "-").replace(/^-+|-+$/g, "") || uid().slice(0, 8);
        const existing = findProvider(data, id);
        if (existing) {
          existing.name = str(p.name).slice(0, 80);
          existing.platform_id = str(p.platform_id || "other").slice(0, 80);
          existing.base_url = str(p.base_url).trim();
          existing.enabled = Boolean(p.enabled);
        } else {
          data.providers.push({
            id,
            name: str(p.name).slice(0, 80),
            platform_id: str(p.platform_id || "other").slice(0, 80),
            base_url: str(p.base_url).trim(),
            api_key: "",
            enabled: Boolean(p.enabled),
          });
        }
      });
      const s = imported.settings || {};
      if (s.currency === "CNY" || s.currency === "USD") data.settings.currency = s.currency;
      if (s.usd_to_cny !== undefined && s.usd_to_cny !== null) data.settings.usd_to_cny = Math.max(0.01, num(s.usd_to_cny));
      if (s.monthly_budget !== undefined && s.monthly_budget !== null) data.settings.monthly_budget = Math.max(0, num(s.monthly_budget));
      ensureShape(data);
      const seen = new Set(data.records.map((r) => `${r.platform_id}|${r.model}|${r.occurred_at}|${r.total_tokens}`));
      let added = 0;
      (imported.records || []).forEach((raw) => {
        if (!raw || typeof raw !== "object") return;
        const record = normalizeRecord(data, raw);
        const key = `${record.platform_id}|${record.model}|${record.occurred_at}|${record.total_tokens}`;
        if (mode === "merge" && seen.has(key)) return;
        data.records.push(record);
        seen.add(key);
        added += 1;
      });
      saveData(data);
      return okJson({ ok: true, mode, added, total: data.records.length });
    }

    if (pathname === "/api/data" && method === "DELETE") {
      if (str((body || {}).confirm) !== "DELETE") return fail(400, "请输入 DELETE 确认");
      const count = data.records.length;
      data.records = [];
      saveData(data);
      return okJson({ ok: true, deleted: count });
    }

    if (pathname === "/api/ingest" && method === "POST") {
      let token = headerValue(headers, "x-ingest-token");
      const auth = headerValue(headers, "authorization");
      if (!token && auth.toLowerCase().startsWith("bearer ")) token = auth.slice(7).trim();
      if (!token || token !== data.settings.ingest_token) return fail(401, "ingest token 无效");
      const payload = body || {};
      const usage = payload.usage && typeof payload.usage === "object" ? payload.usage : {};
      const record = normalizeRecord(data, {
        platform_id: payload.platform_id || payload.platform,
        platform_name: payload.platform_name,
        model: payload.model,
        prompt_tokens: payload.prompt_tokens !== undefined ? payload.prompt_tokens : usage.prompt_tokens !== undefined ? usage.prompt_tokens : usage.input_tokens,
        completion_tokens: payload.completion_tokens !== undefined ? payload.completion_tokens : usage.completion_tokens !== undefined ? usage.completion_tokens : usage.output_tokens,
        total_tokens: payload.total_tokens !== undefined ? payload.total_tokens : usage.total_tokens,
        cost: payload.cost,
        currency: payload.currency,
        occurred_at: payload.occurred_at,
        source: payload.source || "api",
        precision: payload.precision || "exact",
        note: payload.note || "",
      });
      data.records.push(record);
      saveData(data);
      return okJson({ ok: true, record });
    }

    return fail(404, "本地模式没有这个接口");
  }

  function headerValue(headers, name) {
    if (!headers) return "";
    if (typeof headers.get === "function") return str(headers.get(name));
    const key = Object.keys(headers).find((k) => k.toLowerCase() === name);
    return key ? str(headers[key]) : "";
  }

  function normalizeBaseUrl(value) {
    let url = str(value).trim().replace(/\/+$/, "");
    if (!url) return "";
    if (!/^https?:\/\//i.test(url)) url = "https://" + url;
    return url;
  }

  const chatUrl = (baseUrl) => {
    const base = str(baseUrl).trim().replace(/\/+$/, "");
    if (!base) return "";
    return base.endsWith("/chat/completions") ? base : `${base}/chat/completions`;
  };

  function extractUsage(payload) {
    if (!payload || typeof payload !== "object") return null;
    const usage = payload.usage;
    if (!usage || typeof usage !== "object") return null;
    let prompt = num(usage.prompt_tokens !== undefined ? usage.prompt_tokens : usage.input_tokens);
    let completion = num(usage.completion_tokens !== undefined ? usage.completion_tokens : usage.output_tokens);
    let total = usage.total_tokens === undefined || usage.total_tokens === null ? prompt + completion : num(usage.total_tokens);
    prompt = Math.trunc(prompt);
    completion = Math.trunc(completion);
    total = Math.trunc(total);
    if (!prompt && !completion && !total) return null;
    return { prompt_tokens: prompt, completion_tokens: completion, total_tokens: total };
  }

  function upstreamError(payload, status) {
    if (payload && typeof payload === "object") {
      const err = payload.error;
      if (err && typeof err === "object" && err.message) return str(err.message).slice(0, 600);
      if (typeof err === "string" && err.trim()) return err.trim().slice(0, 600);
      for (const key of ["message", "detail", "msg"]) if (payload[key]) return str(payload[key]).slice(0, 600);
    }
    if (typeof payload === "string" && payload.trim()) return payload.trim().slice(0, 600);
    return status ? `上游返回 ${status}` : "上游调用失败";
  }

  function messageContent(payload) {
    const choices = payload && payload.choices;
    if (!Array.isArray(choices) || !choices.length) return "";
    const message = choices[0] && choices[0].message;
    if (!message) return "";
    const content = message.content;
    if (typeof content === "string") return content;
    if (Array.isArray(content)) {
      return content
        .map((item) => (item && typeof item === "object" ? str(item.text || item.content) : ""))
        .join("");
    }
    return str(content);
  }

  function usagePayload(record) {
    return {
      prompt_tokens: record.prompt_tokens,
      completion_tokens: record.completion_tokens,
      total_tokens: record.total_tokens,
      cost: record.cost,
      currency: record.currency,
    };
  }

  function addUsageRecord(data, provider, model, usage, precision, note) {
    const record = normalizeRecord(data, {
      platform_id: provider.platform_id || "other",
      model,
      prompt_tokens: usage ? usage.prompt_tokens : 0,
      completion_tokens: usage ? usage.completion_tokens : 0,
      total_tokens: usage ? usage.total_tokens : 0,
      source: "api",
      precision: precision || "exact",
      note: note || "",
      occurred_at: nowIso(),
    });
    data.records.push(record);
    saveData(data);
    return record;
  }

  async function providerModels(data, providerId) {
    const provider = findProvider(data, providerId);
    if (!provider) return fail(404, "Provider 不存在");
    const key = str(provider.api_key).trim();
    if (!key) return fail(400, "这个平台还没填 API Key");
    const base = str(provider.base_url).trim().replace(/\/+$/, "");
    if (!base) return fail(400, "Provider 缺少 base_url");
    let resp;
    try {
      resp = await nativeFetch(`${base}/models`, { headers: { Authorization: `Bearer ${key}` } });
    } catch (err) {
      return fail(502, `连接上游失败：${err.message || err}（浏览器跨域限制时无法直连）`);
    }
    if (!resp.ok) {
      const text = await resp.text().catch(() => "");
      return fail(502, upstreamError(text, resp.status));
    }
    const payload = await resp.json().catch(() => null);
    const list = payload && Array.isArray(payload.data) ? payload.data : [];
    const models = list.map((m) => str(m && m.id)).filter(Boolean);
    return okJson({ ok: true, models });
  }

  async function handleChat(body) {
    const data = loadData();
    const provider = findProvider(data, str((body || {}).provider_id));
    if (!provider) return fail(404, "Provider 不存在");
    if (!provider.enabled) return fail(403, "Provider 未启用");
    const key = str(provider.api_key).trim();
    if (!key) return fail(400, "这个平台还没填 API Key");
    const url = chatUrl(provider.base_url);
    if (!url) return fail(400, "Provider 缺少 base_url");

    const model = str((body || {}).model).trim();
    const messages = Array.isArray(body.messages) ? body.messages : [];
    if (!messages.length) return fail(400, "消息不能为空");
    const stream = body.stream !== false;

    const upstreamBody = { model, messages, stream };
    if (stream) upstreamBody.stream_options = { include_usage: true };
    if (body.temperature !== undefined && body.temperature !== null) upstreamBody.temperature = Math.max(0, Math.min(2, num(body.temperature)));
    if (body.max_tokens) upstreamBody.max_tokens = Math.max(1, Math.min(32768, Math.trunc(num(body.max_tokens))));

    let resp;
    try {
      resp = await nativeFetch(url, {
        method: "POST",
        headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
        body: JSON.stringify(upstreamBody),
      });
    } catch (err) {
      return fail(502, `连接上游失败：${err.message || err}（该平台不允许浏览器直连，请换 DeepSeek / Kimi / 硅基流动 / 豆包 / 通义）`);
    }

    if (!resp.ok) {
      const text = await resp.text().catch(() => "");
      let payload = text;
      try {
        payload = JSON.parse(text);
      } catch {}
      let message = upstreamError(payload, resp.status);
      if (resp.status === 400) message += "（如果这个平台不支持流式，关掉「流式」再试）";
      return fail(502, message);
    }

    if (!stream) {
      const result = await resp.json().catch(() => null);
      if (!result) return fail(502, "上游返回的不是 JSON");
      let usage = extractUsage(result);
      let precision = "exact";
      let note = "";
      if (!usage) {
        const prompt = estimateTokens(messageText(messages));
        const completion = estimateTokens(messageContent(result));
        usage = { prompt_tokens: prompt, completion_tokens: completion, total_tokens: prompt + completion };
        precision = "estimate";
        note = "上游未返回 usage，按字符估算";
      }
      const record = addUsageRecord(data, provider, model, usage, precision, note);
      return okJson({
        ok: true,
        content: messageContent(result),
        usage: usagePayload(record),
        record,
        model: str(result.model) || model,
      });
    }

    // 流式：原样转发，同时累计文本与 usage，结束后补一条 token_meter 事件
    const reader = resp.body.getReader();
    const decoder = new TextDecoder();
    const encoder = new TextEncoder();
    let buffer = "";
    let usage = null;
    let text = "";

    const out = new ReadableStream({
      start(controller) {
        (async () => {
          try {
            for (;;) {
              const { done, value } = await reader.read();
              if (done) break;
              controller.enqueue(value);
              buffer += decoder.decode(value, { stream: true });
              let idx = buffer.indexOf("\n");
              while (idx >= 0) {
                const line = buffer.slice(0, idx).trim();
                buffer = buffer.slice(idx + 1);
                idx = buffer.indexOf("\n");
                if (!line.startsWith("data:")) continue;
                const chunk = line.slice(5).trim();
                if (!chunk || chunk === "[DONE]") continue;
                let obj;
                try {
                  obj = JSON.parse(chunk);
                } catch {
                  continue;
                }
                const found = extractUsage(obj);
                if (found) usage = found;
                const delta = obj.choices && obj.choices[0] && obj.choices[0].delta;
                if (delta && typeof delta.content === "string") text += delta.content;
              }
            }
            let precision = "exact";
            let note = "";
            if (!usage) {
              const prompt = estimateTokens(messageText(messages));
              const completion = estimateTokens(text);
              usage = { prompt_tokens: prompt, completion_tokens: completion, total_tokens: prompt + completion };
              precision = "estimate";
              note = "流式响应未返回 usage，按字符估算";
            }
            const record = addUsageRecord(data, provider, model, usage, precision, note);
            controller.enqueue(encoder.encode(`data: ${JSON.stringify({ token_meter: usagePayload(record) })}\n\n`));
            controller.enqueue(encoder.encode("data: [DONE]\n\n"));
          } catch (err) {
            try {
              controller.enqueue(
                encoder.encode(`data: ${JSON.stringify({ error: { message: str(err && err.message ? err.message : err).slice(0, 300) || "流式调用失败" } })}\n\n`)
              );
            } catch {}
          } finally {
            try {
              controller.close();
            } catch {}
          }
        })();
      },
    });

    return new Response(out, {
      status: 200,
      headers: { "content-type": "text/event-stream; charset=utf-8", "cache-control": "no-store" },
    });
  }

  /* ---------------- fetch 拦截 ---------------- */

  // 静态构建（tools/build_web.py）会在 index.html 写入 <meta name="tm-mode" content="local">。
  // 有标记就直接进本地模式，连探测请求都不发，控制台不会出现 404 红字。
  const FORCED_MODE = (() => {
    try {
      const el = document.querySelector('meta[name="tm-mode"]');
      return el ? String(el.getAttribute("content") || "").trim() : "";
    } catch {
      return "";
    }
  })();

  let MODE = FORCED_MODE === "local" ? "local" : "unknown"; // unknown | server | local

  // 没有标记时探一次后端：纯静态托管会返回 404/405/501，切本地模式
  const READY = MODE === "local" ? Promise.resolve("local") : (async () => {
    try {
      const probe = new URL("api/health", location.href).href;
      const res = await nativeFetch(probe, { headers: { Accept: "application/json" } });
      MODE = res.status === 404 || res.status === 405 || res.status === 501 ? "local" : "server";
    } catch {
      MODE = "local";
    }
    return MODE;
  })();

  function urlOf(input) {
    try {
      if (typeof input === "string") return new URL(input, location.href);
      if (input && typeof input.url === "string") return new URL(input.url, location.href);
      return new URL(String(input), location.href);
    } catch {
      return null;
    }
  }

  function bodyOf(init, input) {
    const raw = init && init.body !== undefined && init.body !== null ? init.body : input && typeof input === "object" && "body" in input ? null : undefined;
    if (raw === undefined || raw === null) return null;
    if (typeof raw === "string") {
      try {
        return JSON.parse(raw);
      } catch {
        return null;
      }
    }
    return null;
  }

  // 页面可能部署在子路径（如 /token/），统一剥掉前缀再交给本地路由
  const BASE_DIR = (() => {
    const p = location.pathname;
    return p.endsWith("/") ? p : p.replace(/[^/]*$/, "");
  })();

  function apiPath(pathname) {
    if (BASE_DIR && BASE_DIR !== "/" && pathname.startsWith(BASE_DIR)) {
      return "/" + pathname.slice(BASE_DIR.length);
    }
    return pathname;
  }

  async function localResponse(method, url, init, input) {
    const pathname = apiPath(url.pathname);
    if (pathname === "/api/chat" && method === "POST") return handleChat(bodyOf(init, input));
    return handleApi(method, pathname, url.searchParams, bodyOf(init, input), (init && init.headers) || (input && input.headers));
  }

  async function shim(input, init) {
    const url = urlOf(input);
    if (!url || url.origin !== location.origin || !apiPath(url.pathname).startsWith("/api/")) {
      return nativeFetch(input, init);
    }
    const method = str((init && init.method) || (input && input.method) || "GET").toUpperCase();

    if (MODE === "unknown") await READY;
    if (MODE === "local") return localResponse(method, url, init, input);
    return nativeFetch(input, init);
  }

  if (nativeFetch) {
    window.fetch = function (input, init) {
      try {
        return shim(input, init);
      } catch (err) {
        return nativeFetch(input, init);
      }
    };
  }

  window.__tokenMeterLocal = {
    version: VERSION,
    get mode() {
      return MODE;
    },
    export: () => JSON.stringify(loadData(), null, 2),
    reset: () => {
      saveData(defaultData());
      return "ok";
    },
  };
})();
