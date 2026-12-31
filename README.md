# Personal Academic Website

任隽丰的个人学术网站（rjfgo.com）。纯静态页面，三种语言（English / Français / 中文），已包含 Docker/Colima 部署配置。

## 本地运行

```bash
docker compose up -d --build
```

打开：

```text
http://localhost:8099
```

不想用 Docker 时，在仓库根目录起任意静态服务器也可以预览：

```bash
python3 -m http.server 8099
```

## 文件结构

| 文件 | 内容 |
| --- | --- |
| `index.html` | 页面结构和**英文**文案 |
| `script.js` | **法文、中文**文案（文件开头的 `translations`），以及语言切换、导航、引用复制等交互 |
| `styles.css` | 全部样式：字体、配色、地层柱状图、响应式布局、打印样式 |
| `404.html` | 找不到页面时显示 |
| `assets/` | 字体、图标、分享预览图；以后的照片、简历、海报也放这里 |
| `tools/` | 维护时用的检查、截图和分享图生成脚本，不会打包进镜像（见“检查与截图脚本”） |
| `nginx.conf`、`Dockerfile`、`docker-compose.yml` | 部署配置 |

## 修改内容

### 文字

每段可翻译的文字在 `index.html` 里带一个 `data-i18n="键名"`（含链接的段落用 `data-i18n-html`）。

1. 英文：直接改 `index.html`。
2. 法文、中文：在 `script.js` 的 `fr`、`zh` 里改同名的键。

某种语言缺少某个键时，页面会回退显示英文，不会留空。

写 CO₂ 时用 `CO<sub>2</sub>`，所在段落用 `data-i18n-html`。不要直接输入“₂”这个字符：网站字体里没有它，浏览器会换成别的字体来显示。浏览器标签页标题和 `<meta>` 描述不经过网站字体，可以直接写“CO₂”。

### 新增一篇论文

复制 `index.html` 里 `<li class="entry pub">…</li>` 整块，改标题、作者、期刊、链接和 BibTeX。注意两处 id 要成对且全页唯一：按钮的 `aria-controls="bib-xxx"` 与下面的 `<div class="bib" id="bib-xxx">`。

### 新增动态、教育经历

复制对应列表里的一个 `<li class="entry">…</li>`，新文字起一个新的 `data-i18n` 键名，并在 `script.js` 的 `fr`、`zh` 里补上翻译。

动态的日期精确到月，写成 `<time datetime="2026-10">Oct 2026</time>`。`datetime` 里的“年-月”决定显示内容，三种语言会自动按各自格式显示（Oct 2026、oct. 2026、2026 年 10 月）；标签里的英文只在浏览器禁用 JavaScript 时出现。

### 身份或研究方向变了

除了正文，还有几处访客平时看不到的地方要一起改：

1. `index.html` 的 `<head>`：`<meta name="description">`、`og:description`，以及 JSON-LD 里的 `jobTitle`、`knowsAbout` 等。
2. `script.js` 里 `fr`、`zh` 的 `meta.description`。
3. 分享预览图 `assets/og-image.png`。它是一张图片，文字改了就要重新生成（见“检查与截图脚本”）；换图后把 `og:image` 链接末尾的 `?v=…` 也改掉，否则 Cloudflare 和各社交平台会继续用旧图。

### 页脚的更新日期

改 `index.html` 页脚里的 `data-updated="2026-12"`（年-月）即可，三种语言会自动按各自格式显示。

### 照片、简历、海报

把文件放进 `assets/`（例如 `assets/cv.pdf`、`assets/portrait.jpg`），在 `index.html` 里用相对路径引用。`assets/` 整个目录都会打包进镜像，不需要改 Dockerfile。

### 改完样式或脚本之后

线上经过 Cloudflare，样式和脚本会被缓存约 4 小时。把 `index.html` 里 `styles.css?v=…` 和 `script.js?v=…` 的版本号改成当天日期，访客就不会读到旧缓存；`404.html` 里也引用了 `styles.css?v=…`，一并更新。然后重新构建：

```bash
docker compose up -d --build
```

## 检查与截图脚本

`tools/` 里的脚本只在维护时使用，不会打包进镜像。它们用 Playwright 驱动 Chromium，第一次使用前安装一次：

```bash
cd tools && npm install && npx playwright install chromium
```

| 脚本 | 用途 |
| --- | --- |
| `tools/check.js` | 在真实浏览器里检查站点：语言切换、字体、导航、引用复制、手机菜单、320 px 窄屏、禁用 JavaScript、404 页，以及当前内容（身份、动态日期、论文、链接） |
| `tools/og-image.js` | 重新生成分享预览图 `assets/og-image.png` |
| `tools/shot-sections.js` | 按栏目给本地文件截图，用来检查版面 |
| `tools/shot-live.js` | 给运行中的站点截首屏（英、中、法桌面端和英文手机端） |

检查本机容器或线上站点（地址必须由 nginx 提供，`python3 -m http.server` 起的预览没有 404 页，会有一项不通过）：

```bash
node tools/check.js http://localhost:8099/
node tools/check.js https://rjfgo.com/
```

`check.js` 第 9 部分的常量记录的是当前内容：身份、动态月份、论文顺序、页脚日期、链接地址。改了这些内容，要同步改常量，否则对应的检查会不通过。

重新生成分享预览图。图上的那句话写在 `tools/og-image.js` 里，先改那里：

```bash
node tools/og-image.js . assets/og-image.png
```

## 语言

首次访问时按浏览器语言选择（中文 → 中文，法文 → 法文，其余 → 英文）；访客手动切换后会记住选择。也可以用链接指定语言，例如 `rjfgo.com/?lang=zh`。

## Colima

当前 Docker context 可以指向 Colima：

```bash
docker context use colima
docker compose up -d --build
```

## 外网访问

容器启动后，站点会监听 Mac 的 `8099` 端口。想让外网访问，通常有三种方式：

1. 路由器端口映射：把公网 `80/443` 转发到这台 Mac 的 `8099`。
2. 使用 Cloudflare Tunnel、Tailscale Funnel 或 ngrok 暴露本地服务。
3. 部署到一台有公网 IP 的 VPS，并运行同一个 Docker Compose。

如果你有域名，建议使用 Cloudflare Tunnel 或 VPS + Caddy/Traefik 自动签发 HTTPS。

## 字体

Spectral、IBM Plex Sans 和 Noto Serif SC（仅“任隽丰”三个字的子集）均以 SIL Open Font License 1.1 授权，字体文件与许可证全文在 `assets/fonts/`。站点不向任何第三方服务器请求资源。
