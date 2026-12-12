---
title: 域名与 HTTPS
description: 给主控绑定域名，用 acme.sh 签发证书并自动续期；也可以给每台机器绑定域名，让分享链接用域名代替 IP。
group: install
order: 3
---

## 主控的域名

在主控主机上运行：

```bash
sudo inx-connect domain console.example.com   # 不带域名时会提示输入
sudo inx-connect domain --remove
```

流程和 x-ui 的「SSL 证书管理 → 申请证书（域名）」一致：

- **签发**：首次使用时安装 acme.sh（以及 socat），通过 HTTP 在 **80 端口**验证域名。签发和续期期间，80 端口必须空闲且能从外部访问。
- **安装**：证书放到 `/opt/inx-connect/cert/`，acme.sh 会自己续期并重启主控。
- **服务**：主控保持原来的端口，自己提供 HTTPS，例如 `https://console.example.com:3100`。
- **链接**：会设置 `INX_PUBLIC_URL`，订阅链接从此使用这个地址，不管控制台是从哪个地址打开的。

> [!WARNING] 重新导入订阅
> 之前通过 IP 导入订阅的设备，需要换成新的链接。

`--remove` 会停止续期，回到普通 HTTP。没有配置域名时，控制台会提示密码和订阅链接在以明文传输。

## 机器的域名

每台机器的域名就是它 3x-ui 面板的证书，也就是 x-ui「SSL 证书管理」设置的那张。有两种方式设置，结果完全一样：

- 在控制台的机器页点「绑定域名」；
- 在 VPS 上运行 `sudo x-ui`。

设置后，这台机器的分享链接会用域名代替 IP。主控每次同步都会重新读取域名，所以在 x-ui 里做的修改也会同步过来。

在控制台绑定时，主控会先检查域名的 A 记录是否指向这台 VPS，然后由网关在 VPS 上执行 x-ui 的证书流程：

1. acme.sh 在 80 端口做 standalone 验证；
2. 把证书安装到 `/root/cert/<域名>/`，续期后执行 `x-ui restart`；
3. 把证书设为面板证书；
4. 重启 x-ui。

解除绑定会重置面板证书，链接回到 IP。
