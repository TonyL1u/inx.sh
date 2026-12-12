---
title: Subscriptions
description: Tick clients from any machines to build one subscription link. Subscriptions are built from snapshots, so they work while a machine is down.
group: use
order: 2
---

## Build a subscription

In the console: pair a machine, see its clients, tick clients from any machines, and get a subscription link. A freshly installed gateway comes with one VLESS + Reality client, so a new VPS has something to pick right after pairing.

Each ticked client is a **node** inside the controller: one client of one inbound on one machine. A node is created the first time it is picked and reused afterwards. It carries the display name used in every subscription that contains it. The default name is the machine plus the inbound remark, plus the client when the inbound has several. Renaming a member of a subscription renames its node.

## The subscription address

```text
https://<controller>/sub/<token>
```

The address needs no login; the token is the credential.

- **Format:** the members' share links, renamed to the node names, in member order, newline-separated and base64-encoded. Shadowrocket and v2rayN both expect this.
- **Headers:** `profile-title` with the subscription name, `profile-update-interval: 12`, and `Cache-Control: no-store`.
- **Several endpoints:** when a node has several endpoints (external proxies), the extra links are numbered.

## Member states

Subscriptions come from each machine's last successful snapshot, so they keep working while a machine is unreachable. A member is skipped, but kept, while it is:

| State | Meaning |
| --- | --- |
| `missing` | Its inbound or client is gone from 3x-ui |
| `disabled` | Switched off in 3x-ui |
| `unsupported` | The gateway cannot build links for it |
| `unknown` | The gateway predates client listing |

## Changes and rotation

- Renames and member changes reach devices at the same URL the next time they refresh.
- Rotating the token retires the old URL immediately.
- Deleting a machine removes its clients from every subscription.

## Supported protocols

The gateway builds share links the way 3x-ui v3.11.0's subscription engine does: VLESS, VMess, Trojan, Shadowsocks and Hysteria over TCP (including the HTTP header), WebSocket, gRPC, HTTPUpgrade and XHTTP, with TLS or Reality, and one link per external proxy.

Clients of other protocols (WireGuard, TUIC, MTProto, …) or kcp transports are listed as `unsupported`, with no links.
