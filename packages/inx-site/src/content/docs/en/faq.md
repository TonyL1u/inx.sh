---
title: FAQ
description: Protocols, passwords, requirements, HTTPS and other common questions.
group: use
order: 3
---

## Which protocols are supported?

VLESS, VMess, Trojan, Shadowsocks and Hysteria, over TCP, WebSocket, gRPC, HTTPUpgrade and XHTTP, with TLS or Reality. See [Subscriptions](/en/docs/subscriptions/#supported-protocols).

## I forgot the admin password

On the controller host, run:

```bash
sudo inx-connect setup-code --reset
```

It prints a link that sets a new password and signs out every session.

## What do I need?

- **Gateway:** glibc-based Linux (amd64 or arm64) with systemd; exactly one public IPv4 for the first install; the controller can reach TCP `3101`.
- **Controller:** any Linux host with Docker Engine and the Compose plugin.

## How do I turn on HTTPS?

Run `sudo inx-connect domain` on the controller host. Port 80 must be free while the certificate is issued. See [Domain and HTTPS](/en/docs/domain/).

## Can I update 3x-ui on the VPS?

No. Share links follow 3x-ui v3.11.0, and the gateway supports only that version. Do not use the update option in the x-ui menu.

## Does a subscription work while a machine is offline?

Yes. Subscriptions come from each machine's last successful snapshot; the controller never calls a gateway while a device waits.

## I reinstalled a gateway. How do I reconnect the machine?

The node ID stays in `/var/lib/inx-gateway/node-id` through an uninstall. After reinstalling, use Re-pair on the machine in the console and paste the new code.

## How do I back up the controller?

Back up `/opt/inx-connect/.env` and `/opt/inx-connect/data` together. The database is useless without the `INX_SECRET_KEY` in `.env`.
