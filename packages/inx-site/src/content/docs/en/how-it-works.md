---
title: How it works
description: Gateways expose their inbounds read-only; the controller builds subscriptions from snapshots. Each credential stays where it belongs.
group: start
order: 2
---

## The parts

| Part | Runs on | Role |
| --- | --- | --- |
| INX Gateway | each VPS | Serves the local 3x-ui inbounds, clients and ready-made share links over HTTPS (TCP `3101` by default) |
| INX Connect | a host you choose | Pairs and syncs machines, stores nodes and subscriptions, serves the console and the `/sub` address |
| Console | served by the controller | Web UI: add machines, tick clients, manage subscriptions |

## Pairing and the pinned certificate

On first start the gateway creates a self-signed certificate (valid for 10 years) and a gateway token, then prints a pairing code. The code carries three things: the gateway's endpoint, the gateway token, and the SHA-256 fingerprint of the certificate.

When the controller gets a pairing code it:

1. makes one TLS handshake, sending nothing, and checks the certificate's fingerprint;
2. calls `GET /v1/info` with the token, which records the node ID and gateway version;
3. calls `GET /v1/inbounds` and stores the first inbound snapshot.

The machine is saved only when all three pass. From then on, the certificate seen at pairing is the only trusted CA, and its fingerprint is checked on every connection. The gateway token is encrypted with `INX_SECRET_KEY` before it goes into SQLite.

## Syncs and snapshots

The controller syncs every machine every 5 minutes (`INX_SYNC_INTERVAL_SECONDS`) and keeps the last successful snapshot each time. When a sync fails, the machine shows why, for example offline, needs re-pairing or panel error, and its inbounds stay available.

Subscriptions are always built from snapshots, never by calling a gateway while a device waits. So a subscription keeps working while one of its machines is unreachable.

## Where the credentials live

| Credential | Kept |
| --- | --- |
| 3x-ui panel token, gateway certificate's private key | only on the VPS |
| Gateway token | in the controller's database, encrypted with `INX_SECRET_KEY` |
| Subscription token | in the controller's database; rotating it retires the old link at once |
| Share links | built by the gateway; they leave the controller only through `/sub` |
