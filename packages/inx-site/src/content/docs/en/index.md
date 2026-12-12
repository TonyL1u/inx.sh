---
title: Quick start
description: Install the controller, install a gateway on each VPS and pair it, then tick clients to build a subscription. Three commands in all.
group: start
order: 1
---

INX Connect has two parts:

- **The controller** (INX Connect) runs on a host of your own as one Docker image, with the console. It stores machines, nodes and subscriptions, and serves the subscription links.
- **The gateway** (INX Gateway) runs on each VPS and hands the local 3x-ui inbound list to the controller over HTTPS. The panel token and private keys never leave the VPS.

## 1. Install the controller

On a Linux host with Docker Engine and the Compose plugin, run:

```bash
curl -fsSL https://inx.sh/connect | sudo bash
```

The installer prints a **one-time setup link**, valid for 24 hours. Open it to set the admin password. The console listens on `http://<public IP>:3100` by default; allow that port in the firewall or security group. See [Install the controller](/en/docs/controller/).

## 2. Install a gateway and pair

On each VPS, run:

```bash
curl -fsSL https://inx.sh/bootstrap | sudo bash
```

It prints a pairing code when it is done. In the console, open Machines, choose Add VPS and paste the code. The controller must reach TCP `3101` on the VPS. See [Gateway and pairing](/en/docs/gateway/).

> [!NOTE] A clean VPS works too
> If the VPS has no 3x-ui yet, the gateway installs 3x-ui v3.11.0 and creates a VLESS + Reality inbound, so there is a client to pick as soon as it is paired.

## 3. Build a subscription

In the console, tick clients from any machines to get a subscription link:

```text
https://<controller>/sub/<token>
```

Import it into Shadowrocket, v2rayN or a similar client. See [Subscriptions](/en/docs/subscriptions/).

## Next

- Give the controller a domain and turn on HTTPS: [Domain and HTTPS](/en/docs/domain/)
- See how the controller and gateways talk: [How it works](/en/docs/how-it-works/)
