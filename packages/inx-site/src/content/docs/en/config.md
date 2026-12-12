---
title: Configuration
description: The settings the installer manages, and every environment variable the controller image reads.
group: reference
order: 1
---

## Installer settings

The installer keeps its settings in `/opt/inx-connect/.env`, which `compose.yaml` reads. To change one, rerun the installer with the matching option (see [Install the controller](/en/docs/controller/#options)) rather than editing either file.

| Variable | Comes from |
| --- | --- |
| `INX_IMAGE` / `INX_VERSION` | `--image` / `--version` |
| `INX_PORT` | `--port` |
| `INX_SECRET_KEY` | generated on first install |
| `INX_CERT_DOMAIN` / `INX_PUBLIC_URL` | `inx-connect domain` |

## Controller environment variables

The controller image reads these. With the installer only the settings above matter; when you run the image with Docker yourself, set them directly.

| Variable | Default | Purpose |
| --- | --- | --- |
| `INX_SECRET_KEY` | required in production | 32 bytes as hex (`openssl rand -hex 32`) or base64url. The controller refuses to start with a key that does not match the database |
| `INX_DATA_DIR` | `/data` (image) | SQLite database directory |
| `HOST` / `PORT` | `0.0.0.0` / `3100` (image) | Listen address |
| `INX_TRUST_PROXY` | private networks | Comma-separated addresses or CIDRs whose `X-Forwarded-*` headers are trusted |
| `INX_CONSOLE_DIR` | `public/` next to the bundle | Console build to serve |
| `INX_TLS_CERT` / `INX_TLS_KEY` | `/cert/fullchain.pem` / `/cert/privkey.pem` | When both exist, the controller serves HTTPS on its port (`inx-connect domain` puts them there) |
| `INX_PUBLIC_URL` | unset | The origin devices reach the controller at, e.g. `https://console.example.com:3100`; subscription links use it |
| `INX_SYNC_INTERVAL_SECONDS` | `300` | How often every machine is re-synced in the background; `0` disables it |
| `INX_GATEWAY_TIMEOUT_MS` | `10000` | Timeout for each request to a gateway |

## Gateway files

| Path | Contents |
| --- | --- |
| `/opt/inx-gateway` | The gateway and its own Node.js |
| `/etc/inx-gateway` | The gateway's saved credentials |
| `/var/lib/inx-gateway/node-id` | The node ID; kept through an uninstall |
| `/usr/local/bin/inx-gateway` | The command link |
