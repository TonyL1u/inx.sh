---
title: 安装主控
description: 主控是一个 Docker 镜像，包含 API 和控制台。一条命令安装，重新运行即升级。
group: install
order: 1
---

## 环境要求

- 任意 Linux 主机，装有 Docker Engine 和 Compose 插件
- 控制台端口（默认 TCP `3100`）在防火墙或安全组里放行
- 主控要能连到每台 VPS 的 TCP `3101`

## 安装

```bash
curl -fsSL https://inx.sh/connect | sudo bash
```

和 x-ui 面板一样，主控装好后直接监听一个公网 HTTP 端口：`http://<公网 IP>:3100`。

安装脚本会：

1. 写入 `/opt/inx-connect/.env` 和 `/opt/inx-connect/compose.yaml`；
2. 生成 `INX_SECRET_KEY`，用来加密保存的网关凭据；
3. 启动主控，并打印一个**一次性设置链接**，24 小时内有效。

打开设置链接设置管理员密码。没有这个链接，谁也无法初始化控制台。

## 安装选项

选项会保存到 `/opt/inx-connect/.env`，所以再次运行时只需要写要改的那一项：

| 选项 | 作用 |
| --- | --- |
| `--version latest\|beta\|X.Y.Z` | 镜像标签 |
| `--image REPO` | 镜像仓库，比如一个镜像加速地址 |
| `--port N` | 监听端口 |

```bash
curl -fsSL https://inx.sh/connect | sudo bash -s -- --version beta --port 8443
```

## 升级与备份

再次运行安装脚本就会原地升级，数据、密钥和域名都会保留。

> [!WARNING] 一起备份
> 备份时要把 `/opt/inx-connect/.env` 和 `/opt/inx-connect/data` 放在一起。没有 `.env` 里的密钥，数据库就没法用。

## 主机上的命令

安装脚本会装一个 `inx-connect` 命令：

| 命令 | 作用 |
| --- | --- |
| `sudo inx-connect url` | 显示设备使用的地址 |
| `sudo inx-connect setup-code` | 重新打印设置链接（只在首次设置前有效） |
| `sudo inx-connect setup-code --reset` | 忘了密码时用：生成一个重设密码的链接，并让所有会话下线 |
| `sudo inx-connect domain` | 绑定域名并启用 HTTPS，见 [域名与 HTTPS](/docs/domain/) |
| `sudo inx-connect status` | 查看运行状态 |
| `sudo inx-connect logs -f` | 查看日志 |
| `sudo inx-connect restart` | 重启主控 |
