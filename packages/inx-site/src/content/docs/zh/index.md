---
title: 快速开始
description: 先装主控，再在每台 VPS 上装网关并配对，最后勾选客户端生成订阅。整个过程三条命令。
group: start
order: 1
---

INX Connect 由两部分组成：

- **主控**（INX Connect）：跑在你自己的一台主机上，一个 Docker 镜像，带控制台。它保存机器、节点和订阅，并对外提供订阅链接。
- **网关**（INX Gateway）：装在每台 VPS 上，通过 HTTPS 把本机 3x-ui 的入站列表交给主控。面板令牌和私钥都不离开 VPS。

## 1. 安装主控

找一台装有 Docker Engine 和 Compose 插件的 Linux 主机，运行：

```bash
curl -fsSL https://inx.sh/connect | sudo bash
```

安装脚本会打印一个**一次性设置链接**，24 小时内有效。打开它设置管理员密码。控制台默认在 `http://<公网 IP>:3100`，记得在防火墙或安全组放行这个端口。详见 [安装主控](/docs/controller/)。

## 2. 安装网关并配对

在每台 VPS 上运行：

```bash
curl -fsSL https://inx.sh/bootstrap | sudo bash
```

装完会打印一个配对码。在控制台的「机器」页点「添加 VPS」，把配对码粘贴进去。主控要能连到 VPS 的 TCP `3101`。详见 [安装网关与配对](/docs/gateway/)。

> [!NOTE] 干净的 VPS 也能直接用
> 如果 VPS 上还没有 3x-ui，网关会装好 3x-ui v3.11.0，并创建一个 VLESS + Reality 入站，配对后马上就有客户端可选。

## 3. 生成订阅

在控制台里勾选任意机器上的客户端，生成订阅链接：

```text
https://<主控地址>/sub/<token>
```

把链接导入 Shadowrocket、v2rayN 等客户端即可。详见 [订阅](/docs/subscriptions/)。

## 下一步

- 给主控绑定域名，启用 HTTPS：[域名与 HTTPS](/docs/domain/)
- 了解主控和网关之间如何通信：[工作原理](/docs/how-it-works/)
