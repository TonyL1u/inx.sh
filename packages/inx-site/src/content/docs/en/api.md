---
title: API
description: The gateway's HTTP API, and the controller API the console uses.
group: reference
order: 2
---

## Gateway HTTP API

The gateway serves HTTPS on TCP `3101` with a self-signed certificate, pinned by the fingerprint in the pairing code.

| GET | Authentication | Response |
| --- | --- | --- |
| `/health` | None | Service name and API version; does not query the panel |
| `/v1/info` | Gateway token | Node ID, version and capabilities |
| `/v1/inbounds` | Gateway token | `inbounds` array with `id`, `remark`, `protocol`, `port`, `enabled` and `clients` (`email`, `enabled`, `links`, and `unsupported` when no link can be built) |
| `/v1/domain` | Gateway token | The panel certificate's domain and the last bind request's progress. `POST { domain }` / `DELETE` queue a bind or removal (202) |

A `401` means the gateway token is missing or invalid. A `502` is a panel error, with the reason in the response. A panel timeout returns `504`.

## Controller API

Every route below needs a session.

### Machines

| Route | Purpose |
| --- | --- |
| `GET /api/machines` | List with status, last error, inbound count and sync times |
| `POST /api/machines` `{ pairCode, name? }` | Pair. 201 for a new machine, or 200 with `repaired: true` for a known node |
| `GET /api/machines/:id` | The machine and its last inbound snapshot |
| `PATCH /api/machines/:id` `{ name?, pairCode? }` | Rename, or re-pair with a code from the same node (`409 NODE_MISMATCH` otherwise) |
| `POST /api/machines/:id/sync` | Sync now. A failure is recorded on the machine, not returned as an HTTP error |
| `DELETE /api/machines/:id` | Forget the machine. The VPS is not touched |
| `GET/POST/DELETE /api/machines/:id/domain` | Read, bind or remove the machine's domain |

Pairing failures return `400 INVALID_PAIR_CODE`, or `502` with one of `GATEWAY_UNREACHABLE`, `GATEWAY_TIMEOUT`, `GATEWAY_CERT_MISMATCH`, `GATEWAY_AUTH`, `GATEWAY_RESPONSE`, or a `PANEL_*` code passed through from the gateway.

### Subscriptions

| Route | Purpose |
| --- | --- |
| `GET /api/clients` | Every machine's inbounds and clients, for the picker. No links |
| `POST /api/subscriptions` `{ name, clients? }` | Create, optionally with members |
| `PUT /api/subscriptions/:id/clients` `{ clients }` | Replace the members by client, in order |
| `PUT /api/subscriptions/:id/nodes` `{ nodeIds }` | Replace the members by node ID (for reordering) |
| `GET/PATCH/DELETE /api/subscriptions/:id` | Read, rename, delete |
| `POST /api/subscriptions/:id/rotate` | A new token |
| `PATCH /api/nodes/:id` `{ name }` | Rename a node everywhere it is used |

`GET /sub/<token>` needs no session; see [Subscriptions](/en/docs/subscriptions/).
