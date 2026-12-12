---
title: 常见问题
description: 协议、密码、环境要求和 HTTPS 等常见问题。
group: use
order: 3
---

## 支持哪些协议？

VLESS、VMess、Trojan、Shadowsocks 和 Hysteria，传输方式支持 TCP、WebSocket、gRPC、HTTPUpgrade 和 XHTTP，配合 TLS 或 Reality。详见 [订阅](/docs/subscriptions/#支持的协议)。

## 忘了管理员密码怎么办？

在主控主机上运行：

```bash
sudo inx-connect setup-code --reset
```

它会打印一个重设密码的链接，并让所有已登录的会话下线。

## 需要什么环境？

- **网关**：glibc 的 Linux（amd64 或 arm64），带 systemd；首次安装时恰好一个公网 IPv4；主控能连到 TCP `3101`。
- **主控**：任意装有 Docker Engine 和 Compose 插件的 Linux 主机。

## 怎么启用 HTTPS？

在主控主机上运行 `sudo inx-connect domain`。签发证书时 80 端口要空闲。详见 [域名与 HTTPS](/docs/domain/)。

## 可以更新 VPS 上的 3x-ui 吗？

不要。分享链接按 3x-ui v3.11.0 生成，网关只支持这个版本。不要用 x-ui 菜单里的更新选项。

## 机器离线时订阅还能用吗？

能。订阅从每台机器最后一次成功的快照生成，不会在设备拉取时去连网关。

## 网关重装了，怎么接回原来的机器？

节点 ID 保存在 `/var/lib/inx-gateway/node-id`，卸载时不会删除。重装后在控制台对这台机器点「重新配对」，粘贴新的配对码。

## 主控怎么备份？

把 `/opt/inx-connect/.env` 和 `/opt/inx-connect/data` 一起备份。数据库离开 `.env` 里的 `INX_SECRET_KEY` 就没法用。
