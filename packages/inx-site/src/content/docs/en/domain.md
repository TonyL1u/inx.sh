---
title: Domain and HTTPS
description: Give the controller a domain with an acme.sh certificate that renews itself, and give machines domains so their share links use a name instead of an IP.
group: install
order: 3
---

## The controller's domain

On the controller host:

```bash
sudo inx-connect domain console.example.com   # or without a name, to be asked
sudo inx-connect domain --remove
```

This follows x-ui's "SSL Certificate Management → Get SSL (Domain)":

- **Issuance:** acme.sh (installed on first use, with socat) validates the domain over HTTP on **port 80**. Port 80 must be free and reachable during issuance and renewals.
- **Install:** the certificate goes to `/opt/inx-connect/cert/`, and acme.sh renews it by itself, restarting the controller.
- **Serving:** the controller keeps its port and serves HTTPS itself, at `https://console.example.com:3100`.
- **Links:** `INX_PUBLIC_URL` is set, so subscription links use that address whichever address the console is opened at.

> [!WARNING] Import the subscription again
> Devices that imported a link over the IP need the new one.

`--remove` stops renewals and goes back to plain HTTP. Until a domain is set, the console warns that passwords and subscription links travel in plain text.

## A machine's domain

A machine's domain is its 3x-ui panel certificate, the one x-ui's "SSL Certificate Management" sets. Either way of setting it gives the same result:

- Bind domain on the machine's page in the console;
- `sudo x-ui` on the VPS.

Once set, that machine's share links use the domain instead of the IP. The controller re-reads the domain on every sync, so changes made in x-ui show up too.

Binding from the console first checks that the domain's A record points at the VPS. The gateway then runs x-ui's certificate steps on the VPS:

1. acme.sh standalone validation on port 80;
2. install the certificate to `/root/cert/<domain>/`, running `x-ui restart` after renewals;
3. set it as the panel certificate;
4. restart x-ui.

Removing the domain resets the panel certificate, and links go back to the IP.
