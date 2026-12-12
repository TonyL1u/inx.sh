---
title: 安装网关与配对
description: INX Gateway 运行在 VPS 上，通过 HTTPS 提供本机 3x-ui 的入站列表。主控只拿到网关令牌，面板令牌和私钥都留在 VPS 上。
group: install
order: 2
---

## 环境要求

- glibc 的 Linux（amd64 或 arm64），带 systemd、Bash、curl、tar、sha256sum 和 OpenSSL
- 首次安装时恰好一个公网 IPv4 地址
- 主控能连到 VPS 的 TCP `3101`

## 安装

在 VPS 上运行安装脚本。默认装最新的稳定版；`--version` 可以固定一个版本或选用 beta，固定的版本不会自动回退。

```bash
# 最新的稳定版
curl -fsSL https://inx.sh/bootstrap | sudo bash

# 固定一个稳定版，或选用 beta
curl -fsSL https://inx.sh/bootstrap | sudo bash -s -- --version 0.1.0
curl -fsSL https://inx.sh/bootstrap | sudo bash -s -- --version 0.1.0-beta.2
```

安装脚本校验下载内容，把网关和自带的 Node.js 解压到 `/opt/inx-gateway`，然后运行 `inx-gateway start`：配置节点、启动 systemd 服务，并打印配对码。

如果 VPS 上已经有 Node.js 22.18 以上的全局安装，也可以用 npm：`sudo npm install -g @inx.sh/gateway`，然后 `sudo inx-gateway start`。

> [!NOTE] 干净的 VPS
> start 会安装 3x-ui v3.11.0（面板只监听本机），并创建一个 VLESS + TCP + Reality 入站（`xtls-rprx-vision`，目标 `www.microsoft.com`），带一个客户端：TCP 443 空闲时用 443，否则用随机高位端口。start 会打印这个端口，记得在防火墙或安全组放行。VPS 上原有的面板不会被加入站。

start 会复用已有的原生 3x-ui v3.11.0。遇到不支持的面板或装了一半的安装，它会停下来。

## 配对

1. 复制 start 打印的配对码。之后可以用 `sudo inx-gateway pair` 再次显示。配对码等同于密码，不要外泄。
2. 在控制台的「机器」页点「添加 VPS」，粘贴配对码。
3. 主控依次完成下面三项检查，全部通过才保存这台机器。

| 检查 | 请求 | 作用 |
| --- | --- | --- |
| 证书 | 一次 TLS 握手，不发送任何数据 | 证书的 SHA-256 必须与配对码一致 |
| 身份 | `GET /v1/info` | 记录节点 ID 和网关版本 |
| 首次快照 | `GET /v1/inbounds` | 保存第一份入站快照 |

此后，配对时那张证书是唯一受信任的 CA，每次连接都会核对指纹。网关令牌用 `INX_SECRET_KEY` 加密保存。

## 管理面板

start 也会像上游安装脚本一样装好 3x-ui 的管理菜单 `x-ui`。用 `sudo x-ui` 查看或修改面板设置，比如账号密码、端口或路径。

改过面板端口或路径，或者重置过设置之后，重新运行 `sudo inx-gateway start`：它每次都会读取面板当前的地址，旧的面板令牌被清掉时也会重新签发。

> [!WARNING] 不要更新 3x-ui
> 不要用 x-ui 菜单里的更新选项。分享链接按 3x-ui v3.11.0 生成，网关只支持这个版本。

## 常用命令

| 命令 | 作用 |
| --- | --- |
| `sudo inx-gateway pair` | 再次显示配对码 |
| `sudo inx-gateway start` | 改过面板端口或路径后重新运行；保留节点身份和证书 |
| `sudo inx-gateway stop` | 停止网关服务 |
| `sudo inx-gateway uninstall` | 移除网关；只有 start 装的 3x-ui 才会一并移除 |

## 卸载与重装

`sudo inx-gateway uninstall` 会移除安装脚本装的所有东西：网关服务、`/etc/inx-gateway`、`/opt/inx-gateway` 和 `/usr/local/bin/inx-gateway`。3x-ui 面板和 `x-ui` 命令只有在是 start 装的时候才会一起移除；VPS 上原有的面板不会被动到。

节点 ID 保存在 `/var/lib/inx-gateway/node-id`，卸载后仍然保留。重装后，在控制台对这台机器用「重新配对」，粘贴新的配对码即可（证书和令牌是新的）。想让这台 VPS 变成一个新节点，就删掉这个文件。
