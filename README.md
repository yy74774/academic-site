# Personal Academic Website

这是一个轻量静态个人学术网站，已包含 Docker/Colima 部署配置。

## 本地运行

```bash
docker compose up -d --build
```

打开：

```text
http://localhost:8099
```

## 修改内容

主要内容在 `index.html`，样式在 `styles.css`。把姓名、邮箱、单位、论文、项目链接替换成你的真实信息即可。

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
