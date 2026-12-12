---
title: Install the controller
description: The controller is one Docker image with the API and the console. One command installs it; running it again upgrades.
group: install
order: 1
---

## Requirements

- Any Linux host with Docker Engine and the Compose plugin
- The console port (TCP `3100` by default) allowed in the firewall or security group
- The controller can reach TCP `3101` on every VPS

## Install

```bash
curl -fsSL https://inx.sh/connect | sudo bash
```

Like x-ui's panel, the controller then listens on a public HTTP port: `http://<public IP>:3100`.

The installer:

1. writes `/opt/inx-connect/.env` and `/opt/inx-connect/compose.yaml`;
2. generates `INX_SECRET_KEY`, which encrypts stored gateway credentials;
3. starts the controller and prints a **one-time setup link**, valid for 24 hours.

Open the setup link to set the admin password. Nobody can initialize the console without it.

## Options

Options are saved in `/opt/inx-connect/.env`, so a rerun only needs the ones that change:

| Option | Purpose |
| --- | --- |
| `--version latest\|beta\|X.Y.Z` | The image tag |
| `--image REPO` | A registry mirror |
| `--port N` | The listen port |

```bash
curl -fsSL https://inx.sh/connect | sudo bash -s -- --version beta --port 8443
```

## Upgrade and back up

Rerunning the installer upgrades in place and keeps the data, the key and the domain.

> [!WARNING] Back up both
> Back up `/opt/inx-connect/.env` and `/opt/inx-connect/data` together. The database is useless without the key in `.env`.

## Host commands

The installer adds an `inx-connect` command:

| Command | Purpose |
| --- | --- |
| `sudo inx-connect url` | The address devices use |
| `sudo inx-connect setup-code` | Print a new setup link (first run only) |
| `sudo inx-connect setup-code --reset` | Forgot the password: a link that replaces it and signs out every session |
| `sudo inx-connect domain` | Set a domain and turn on HTTPS; see [Domain and HTTPS](/en/docs/domain/) |
| `sudo inx-connect status` | Container status |
| `sudo inx-connect logs -f` | Follow the logs |
| `sudo inx-connect restart` | Restart the controller |
