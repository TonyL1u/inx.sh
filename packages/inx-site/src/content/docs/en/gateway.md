---
title: Gateway and pairing
description: INX Gateway runs on a VPS and serves the local 3x-ui inbound list over HTTPS. The controller only gets a gateway token; the panel token and private keys stay on the VPS.
group: install
order: 2
---

## Requirements

- glibc-based Linux (amd64 or arm64) with systemd, Bash, curl, tar, sha256sum and OpenSSL
- Exactly one public IPv4 address for the first install
- The controller can reach TCP `3101` on the VPS

## Install

Run the installer on the VPS. It installs the newest stable release; `--version` pins a release or opts into a beta, and a pinned version never falls back.

```bash
# Newest stable release
curl -fsSL https://inx.sh/bootstrap | sudo bash

# Pin a stable release or opt into a beta
curl -fsSL https://inx.sh/bootstrap | sudo bash -s -- --version 0.1.0
curl -fsSL https://inx.sh/bootstrap | sudo bash -s -- --version 0.1.0-beta.2
```

The installer verifies the download, unpacks the gateway and its own Node.js under `/opt/inx-gateway`, and runs `inx-gateway start`, which configures the node, starts the systemd service and prints a pairing code.

If the VPS already has system-wide Node.js 22.18 or later, npm works too: `sudo npm install -g @inx.sh/gateway`, then `sudo inx-gateway start`.

> [!NOTE] A clean VPS
> Start installs 3x-ui v3.11.0 (the panel listens on loopback only) and creates one VLESS + TCP + Reality inbound (`xtls-rprx-vision`, target `www.microsoft.com`) with one client, on TCP 443 if free or else a random high port. Start prints the port; allow it in the firewall or security group. Panels that were already on the VPS never get inbounds.

Start reuses an existing native 3x-ui v3.11.0. It stops if it finds an unsupported panel or a partial installation.

## Pair

1. Copy the pairing code that start printed. `sudo inx-gateway pair` shows it again. Treat it as a password.
2. In the console, open Machines, choose Add VPS and paste the code.
3. The controller runs the three checks below and saves the machine only if all pass.

| Check | Request | Purpose |
| --- | --- | --- |
| Certificate | One TLS handshake, sending nothing | The certificate's SHA-256 must match the code |
| Identity | `GET /v1/info` | Records the node ID and gateway version |
| First snapshot | `GET /v1/inbounds` | Stores the first inbound snapshot |

From then on the certificate seen at pairing is the only trusted CA, and its fingerprint is checked on every connection. The gateway token is stored encrypted with `INX_SECRET_KEY`.

## Managing the panel

Start also installs the 3x-ui management menu as `x-ui`, as upstream's installer does. Use `sudo x-ui` to view or change panel settings, such as credentials, port or base path.

Rerun `sudo inx-gateway start` after changing the port or base path, or after resetting settings: it reads the panel's current address on every run and issues a new panel token if the old one was wiped.

> [!WARNING] Do not update 3x-ui
> Do not use the menu's update option. Share links follow 3x-ui v3.11.0, and the gateway supports only that version.

## Commands

| Command | Purpose |
| --- | --- |
| `sudo inx-gateway pair` | Show the pairing code again |
| `sudo inx-gateway start` | Rerun after changing the panel port or path; keeps the node identity and certificate |
| `sudo inx-gateway stop` | Stop the gateway service |
| `sudo inx-gateway uninstall` | Remove the gateway; removes 3x-ui only if start installed it |

## Uninstall and reinstall

`sudo inx-gateway uninstall` removes everything the installer set up: the gateway service, `/etc/inx-gateway`, `/opt/inx-gateway` and `/usr/local/bin/inx-gateway`. The 3x-ui panel and its `x-ui` command go too, but only when start installed them; a panel that was already on the VPS is never touched.

The node ID stays in `/var/lib/inx-gateway/node-id`. After a reinstall, use Re-pair on the machine in the console and paste the new code (the certificate and token are new). Delete that file to make the VPS a different node.
