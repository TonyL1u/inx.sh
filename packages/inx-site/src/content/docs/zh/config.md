---
title: 配置项
description: 安装脚本管理的设置，以及主控镜像认的全部环境变量。
group: reference
order: 1
---

## 安装脚本的设置

安装脚本把设置写在 `/opt/inx-connect/.env`，`compose.yaml` 从这里读取。要改设置，带上对应选项重新运行安装脚本（见 [安装主控](/docs/controller/#安装选项)），不要手动编辑这两个文件。

| 变量 | 来自 |
| --- | --- |
| `INX_IMAGE` / `INX_VERSION` | `--image` / `--version` |
| `INX_PORT` | `--port` |
| `INX_SECRET_KEY` | 首次安装时生成 |
| `INX_CERT_DOMAIN` / `INX_PUBLIC_URL` | `inx-connect domain` |

## 主控环境变量

主控镜像认下面这些变量。用安装脚本时只需要关心上面那几项；自己用 Docker 运行镜像时，可以直接设置它们。

| 变量 | 默认值 | 作用 |
| --- | --- | --- |
| `INX_SECRET_KEY` | 生产环境必填 | 32 字节，hex（`openssl rand -hex 32`）或 base64url。密钥和数据库对不上时，主控拒绝启动 |
| `INX_DATA_DIR` | `/data`（镜像内） | SQLite 数据库目录 |
| `HOST` / `PORT` | `0.0.0.0` / `3100`（镜像内） | 监听地址 |
| `INX_TRUST_PROXY` | 私有网段 | 信任其 `X-Forwarded-*` 头的地址或 CIDR，逗号分隔 |
| `INX_CONSOLE_DIR` | 包旁边的 `public/` | 要提供的控制台构建目录 |
| `INX_TLS_CERT` / `INX_TLS_KEY` | `/cert/fullchain.pem` / `/cert/privkey.pem` | 两个文件都存在时，主控在原端口提供 HTTPS（`inx-connect domain` 会把证书放到这里） |
| `INX_PUBLIC_URL` | 未设置 | 设备访问主控的地址，例如 `https://console.example.com:3100`；订阅链接使用它 |
| `INX_SYNC_INTERVAL_SECONDS` | `300` | 后台同步所有机器的间隔；`0` 表示关闭 |
| `INX_GATEWAY_TIMEOUT_MS` | `10000` | 每次请求网关的超时时间 |

## 网关的文件

| 路径 | 内容 |
| --- | --- |
| `/opt/inx-gateway` | 网关和自带的 Node.js |
| `/etc/inx-gateway` | 网关保存的凭据 |
| `/var/lib/inx-gateway/node-id` | 节点 ID，卸载后保留 |
| `/usr/local/bin/inx-gateway` | 命令链接 |
