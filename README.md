# Token 账本

一个可以装到手机桌面上的全平台 Token 用量账本。内置统一对话入口：选平台、选模型、发消息，token 和费用自动记账（也可以纯前端跑，不用后端）；也支持 API 网关自动计量、手机 App 手动补录、按平台/按天汇总、成本估算、CSV/JSON 导入导出。

## 第一次用，只要三步

1. 打开「平台」页，找到你常用的平台，点「填 Key」，粘贴 API Key 保存（保存即自动启用）。
2. 回到「对话」页，顶部选平台，模型名可以点右侧刷新按钮自动拉取。
3. 直接发消息。每条回复下面都会显示这次用了多少 token、花了多少钱。

不用改任何软件的 base_url，也不用记流水账。

## 已经部署好的服务端（推荐用这个）

**https://kb.55160406.org/token/**

这是完整后端版（跑在自有服务器上，`TOKEN_METER_PREFIX=token` 挂在子路径），手机和电脑打开的是同一本账，抓包上报也进这里：

- 手机浏览器打开 →「添加到桌面」，跟原生 App 一样用。
- 数据存在服务器 `/opt/token_meter/data.json`，多设备共用一份。
- 服务器模式没有跨域限制，OpenAI、智谱也能在「对话」页直接用。
- 抓包接入：`/api/ingest` 接受 `X-Ingest-Token`（在「设置 → 抓包接入」里能看到），网页抓包扩展和 mitmproxy addon 都往这里报。

## 网页抓包：浏览器里的 AI 用量自动记账

`tools/capture/extension/` 是一个 Manifest V3 扩展，装上之后在网页版 AI（ChatGPT / DeepSeek / 通义 / 元宝 / Claude / Gemini / Kimi / 豆包 等）正常聊天，每次回复的 token 用量会自动进账本。

安装：`chrome://extensions` → 开「开发者模式」→「加载已解压的扩展程序」→ 选 `extension` 目录。扩展里已预置账本地址和 ingest token，装完点一下「测试连接」显示「连接正常」即可。

原理：`inject.js` 在页面上下文 hook `fetch`/`XHR`，只读响应里的 `usage` 字段；上游不返回 usage 时按文本长度估算，记录里标「估算」。不改请求、不保存对话内容。

命令行抓包（桌面客户端、本地脚本）用 `tools/capture/mitm_addon.py`：

```bash
export TOKEN_METER_URL=https://kb.55160406.org/token
export TOKEN_METER_TOKEN=<设置页里的 ingest_token>
mitmweb -s mitm_addon.py --listen-port 8080
```

> 注意：上报走 Cloudflare，Cloudflare 会拦 Python-urllib 的默认 UA（error 1010），addon 里已带正常 UA，自己写脚本上报时也要带 `User-Agent`。

> 手机 App 内部流量（鸿蒙 / 安卓 / iOS）是系统级证书校验，不 root 装不进用户 CA，第三方抓不到；网页版、桌面客户端可以。

## 最省事的用法：直接用手机打开网页（本机模式）

不想折腾服务器的话，用这个地址就行：

**https://maomao8412.github.io/token-meter/**

- 手机浏览器打开 → 菜单里点「添加到桌面」，图标就跟原生 App 一样，全屏、离线可用。
- 数据（记录 + API Key）只存在这台手机的浏览器本地存储里，不上传任何服务器，也不需要账号。
- 内置「对话」页直接连平台，不需要中转。已实测允许浏览器直连的平台：DeepSeek、Kimi（Moonshot）、豆包（火山方舟）、通义（DashScope）、硅基流动。OpenAI、智谱不开放跨域，浏览器里直连会被拦。
- 本机模式不提供「网关代理」和「抓包上报」，这两个需要自建后端。
- 清缓存或换手机前，到「设置 → 数据」导出 JSON 备份，换机再导入即可。

本机模式是同一份前端代码自动切换的：页面里有 `<meta name="tm-mode" content="local">` 就直接走本机存储，没有这个标记就去找后端 `/api/health`，找到就按服务器模式跑。静态站由下面这条命令生成（输出到 `site/`）：

```bash
python3 tools/build_web.py
```

`site/` 整个目录丢到任何静态托管（GitHub Pages / Nginx / OSS）都能直接用。

## 快速启动

```bash
pip install -r requirements.txt
python3 -m uvicorn app:app --host 0.0.0.0 --port 8000
```

浏览器打开 `http://<服务器地址>:8000`。首次打开没有访问口令，建议到「设置 → 访问安全」设置一个。

数据保存在同目录 `data.json`，写入采用临时文件 + 原子替换；文件损坏时会自动备份为 `data.broken.json`。

也可以用环境变量指定数据文件位置：

```bash
TOKEN_METER_DATA=/var/lib/token-meter/data.json python3 -m uvicorn app:app --host 0.0.0.0 --port 8000
```

## 长期使用：自己部署

预览环境是临时的，想长期用建议放在自己的电脑、NAS 或小服务器上，让它一直跑。

### 方式一：Docker（推荐）

```bash
docker compose up -d --build
```

数据落在 `./data/data.json`，容器重启不丢。升级时 `docker compose up -d --build` 即可。

### 方式二：直接跑

```bash
chmod +x start.sh
./start.sh
```

`start.sh` 会自动建 `.venv`、装依赖、启动在 8000 端口。想换端口用 `PORT=9000 ./start.sh`。

### 手机怎么连

- 同一个 Wi-Fi：手机浏览器打开 `http://<电脑局域网IP>:8000`。HTTP 下不能安装 PWA，但可以先当网页用。
- 想装到桌面 / 在外面也能用：需要一个 HTTPS 地址。最省事的是在跑服务的机器上开一条 Cloudflare Tunnel：

```bash
cloudflared tunnel --url http://127.0.0.1:8000
```

它会给你一个 `https://xxx.trycloudflare.com` 地址，手机打开后就能「添加到桌面」。这个地址在 cloudflared 进程运行期间有效；想固定域名需要自己的域名绑定到 Cloudflare Tunnel。
- 有公网服务器：直接把 8000 端口反代到 HTTPS 域名即可，建议同时设置访问口令。

## 装到鸿蒙手机


1. 手机浏览器打开部署地址。
2. 打开浏览器菜单，选择「添加到桌面」。
3. 之后从桌面图标打开，会以独立窗口运行；首次打开需要联网，静态页面可离线加载。

如果浏览器没有「添加到桌面」，也可以在「设置 → 安装到手机」里点按钮，按提示操作。

## 五种计量方式

### 0. 直接在工具里对话（最省事）

打开首页默认就是「对话」页：

1. 先到「平台」页，给常用的平台填上 API Key，打开开关。
2. 回到「对话」页，顶部选平台、填模型名。
3. 像用聊天软件一样发消息。

每次回复结束，token、费用会自动进账本；点「清空」只清当前对话，不影响账本。支持流式/非流式切换，流式失败会自动提示上游错误。

### 0.5 抓包计量（不改任何软件）

适合已经装在手机/电脑上的 AI 客户端、网页版工具，它们不给你 API Key，但请求会经过网络。目录 `tools/capture/` 里有两个现成工具：

**A. 浏览器扩展（推荐，最省事）**

1. Chrome/Edge 打开 `chrome://extensions`，开启「开发者模式」→「加载已解压的扩展程序」→ 选 `tools/capture/extension/`。
2. 点扩展图标，填账本地址（如 `http://127.0.0.1:8000`）和「设置 → API 接入」里的 `ingest_token`，保存。
3. 正常用网页版 AI 聊天，每次回复结束自动进账。

它只读响应里的 `usage`，不改请求、不上传对话内容。

**B. mitmproxy 插件（覆盖 App 和桌面客户端）**

```bash
pip install mitmproxy
export TOKEN_METER_URL=http://127.0.0.1:8000
export TOKEN_METER_TOKEN=<ingest_token>
mitmweb -s tools/capture/mitm_addon.py --listen-port 8080
```

设备把 HTTP 代理指向 `电脑IP:8080`，装一次 mitmproxy 的 CA 证书即可。支持 OpenAI、Anthropic、Gemini、DeepSeek、豆包等接口形状。

**精度说明**：响应里带 `usage` 时是上游算的精确值（标记「抓包」）；流式没有 usage 时按字符估算（标记「估算」），首页会提示有多少条是估算值。想更准，让客户端发请求时带上 `stream_options.include_usage`。

**限制**：装了证书固定、或明确配置「不信任用户 CA」的 App 抓不到；只能抓你自己设备的流量。

### 1. API 调用走网关（自动）

在「平台」页添加 Provider，填好 `base_url` 和上游 API Key。然后在支持自定义 `base_url` 的工具里这样填：

```python
from openai import OpenAI

client = OpenAI(
    base_url="http://<服务器地址>:8000/proxy/<provider_id>/v1",
    api_key="<设置页里的 app_token>",
)
```

服务端会把 `app_token` 换成本地保存的上游 Key，并把响应里的 `usage` 自动记进账本。流式请求会自动加 `stream_options.include_usage`，尽量拿到最后一个 usage 事件；上游不返回 usage 时记 0 tokens 并备注。

### 2. 直接上报（自动）

适合自己写的脚本、服务端任务、其他语言的调用：

```bash
curl -X POST 'http://<服务器地址>:8000/api/ingest' \
  -H 'Content-Type: application/json' \
  -H 'X-Ingest-Token: <设置页里的 ingest_token>' \
  -d '{"platform_id":"openai","model":"gpt-4o","prompt_tokens":1200,"completion_tokens":800}'
```

也支持 OpenAI 风格的对象：`{"platform":"openai","model":"gpt-4o","usage":{"prompt_tokens":1200,"completion_tokens":800}}`。

### 3. 手动补录

手机 App、网页版、截图里的用量，在「记一笔」里填平台、模型、输入/输出 tokens 即可。费用留空会按平台单价估算，也可以直接填账单金额。

## 费用说明

平台单价按「每 1M tokens」填写，仅用于估算；最终以各平台账单为准。汇总币种在「设置 → 币种与预算」里切换，USD 会按设置的汇率折算成 CNY。

## 数据与备份

- `GET /api/export.csv`：导出 CSV（带 BOM，Excel 可直接打开）。
- `GET /api/export.json`：导出 JSON，不包含访问口令和上游 API Key。
- 「设置 → 数据」可以导入 JSON/CSV，或清空所有记录。

## 主要接口

| 方法 | 路径 | 说明 |
| --- | --- | --- |
| GET | `/api/health` | 健康检查 |
| GET | `/api/state` | 首页聚合数据 |
| GET | `/api/summary` | 汇总 |
| GET/POST | `/api/records` | 记录列表 / 新建 |
| PUT/DELETE | `/api/records/{id}` | 修改 / 删除 |
| GET/POST | `/api/platforms` | 平台列表 / 新建 |
| PUT/DELETE | `/api/platforms/{id}` | 修改 / 删除 |
| GET/POST | `/api/providers` | Provider 列表 / 新建 |
| PUT/DELETE | `/api/providers/{id}` | 修改 / 删除 |
| GET/PUT | `/api/settings` | 设置 |
| POST | `/api/ingest` | 直接上报 |
| ALL | `/proxy/{provider_id}/{path}` | OpenAI 兼容代理 |

## 边界

普通手机 App 内部调用其他平台的 Token 无法被系统自动读取。本工具不抓包、不装证书，只做「网关自动计量 + 官方 usage 上报 + 手动补录」三件事。想覆盖某个 App，优先看它是否支持自定义 API 地址，或是否能导出账单/用量。
