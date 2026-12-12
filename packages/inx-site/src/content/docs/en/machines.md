---
title: Machines
description: Each paired VPS is a machine. The controller syncs its inbounds on a schedule and shows what went wrong when a sync fails.
group: use
order: 1
---

## Add a machine

On the Machines page choose Add VPS and paste the pairing code that `inx-gateway start` (or `inx-gateway pair`) printed. See [Gateway and pairing](/en/docs/gateway/#pair) for what the controller checks.

Pasting a code from a node that is already paired (same node ID) refreshes its credentials instead of adding a duplicate.

## Syncs and status

The controller syncs every machine every 5 minutes by default; the machine page can also sync now. Each sync keeps the last successful inbound snapshot. When a sync fails the machine shows the error, and its inbounds stay available:

| Status | Usual cause |
| --- | --- |
| Offline | The controller cannot reach `3101` on the VPS: the VPS is down, or a firewall or network problem |
| Needs re-pairing | The certificate or token no longer matches, for example after a gateway reinstall |
| Panel error | The gateway answered, but 3x-ui returned an error or timed out |

## Re-pair

A machine's Re-pair only accepts a code from the same node. After a gateway reinstall (the node ID stays in `/var/lib/inx-gateway/node-id`), paste the new code there; the certificate and token are replaced.

## Delete a machine

Deleting only makes the controller forget the machine; nothing on the VPS is touched. Its clients are removed from every subscription.
