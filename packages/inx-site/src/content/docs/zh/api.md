---
title: API
description: 网关的 HTTP API，以及主控控制台使用的 API。
group: reference
order: 2
---

## 网关 HTTP API

网关在 TCP `3101` 上提供 HTTPS，证书是自签名的，通过配对码里的指纹固定。

| GET | 认证 | 响应 |
| --- | --- | --- |
| `/health` | 无 | 服务名和 API 版本；不查询面板 |
| `/v1/info` | 网关令牌 | 节点 ID、版本和能力 |
| `/v1/inbounds` | 网关令牌 | `inbounds` 数组：`id`、`remark`、`protocol`、`port`、`enabled` 和 `clients`（`email`、`enabled`、`links`；无法生成链接时有 `unsupported`） |
| `/v1/domain` | 网关令牌 | 面板证书的域名和最近一次绑定的进度。`POST { domain }` / `DELETE` 排队绑定或移除（202） |

`401` 表示网关令牌缺失或无效；`502` 表示面板出错，响应里带原因；面板超时返回 `504`。

## 主控 API

以下路由都需要登录会话。

### 机器

| 路由 | 作用 |
| --- | --- |
| `GET /api/machines` | 列表，含状态、最近错误、入站数和同步时间 |
| `POST /api/machines` `{ pairCode, name? }` | 配对。新机器返回 201；已知节点返回 200 和 `repaired: true` |
| `GET /api/machines/:id` | 机器和它最后一次的入站快照 |
| `PATCH /api/machines/:id` `{ name?, pairCode? }` | 重命名，或用同一节点的配对码重新配对（否则 `409 NODE_MISMATCH`） |
| `POST /api/machines/:id/sync` | 立即同步。失败记录在机器上，不作为 HTTP 错误返回 |
| `DELETE /api/machines/:id` | 忘掉这台机器，不会动 VPS |
| `GET/POST/DELETE /api/machines/:id/domain` | 查看、绑定或解除机器的域名 |

配对失败时返回 `400 INVALID_PAIR_CODE`，或 `502` 加以下错误码之一：`GATEWAY_UNREACHABLE`、`GATEWAY_TIMEOUT`、`GATEWAY_CERT_MISMATCH`、`GATEWAY_AUTH`、`GATEWAY_RESPONSE`，或网关透传的 `PANEL_*`。

### 订阅

| 路由 | 作用 |
| --- | --- |
| `GET /api/clients` | 所有机器的入站和客户端，供勾选使用；不含链接 |
| `POST /api/subscriptions` `{ name, clients? }` | 创建订阅，可同时指定成员 |
| `PUT /api/subscriptions/:id/clients` `{ clients }` | 按客户端替换成员，保持顺序 |
| `PUT /api/subscriptions/:id/nodes` `{ nodeIds }` | 按节点 ID 替换成员（用于排序） |
| `GET/PATCH/DELETE /api/subscriptions/:id` | 读取、重命名、删除 |
| `POST /api/subscriptions/:id/rotate` | 换一个新 token |
| `PATCH /api/nodes/:id` `{ name }` | 重命名节点，所有用到它的订阅都会更新 |

`GET /sub/<token>` 不需要会话，见 [订阅](/docs/subscriptions/)。
