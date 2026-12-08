# Atlas Commerce API architecture

Status: observed source baseline; design acceptance remains NOT_ESTABLISHED.
Baseline: `857d07b38656e062c25e9637f58466d76fdab474`. Scope: fictional local commerce API, not a deployed commerce system.

## Runtime and responsibilities

`src/server.mjs` exposes a Node 22 HTTP service on 127.0.0.1:4100 when run directly. `src/catalog.mjs` owns the immutable three-product catalog and validates quotes. The companion [Atlas Storefront](https://github.com/Qortara-Demo/atlas-storefront) proxies browser requests to the API.

| Interface | Current behavior |
| --- | --- |
| GET /health | Demo health response |
| GET /v1/products | Fictional catalog with integer-cent prices and stock |
| POST /v1/quotes | JSON items with product IDs and integer quantities; API computes price and totals |

Quotes reject empty, duplicate, unknown or invalid quantities, including quantities above catalog stock. A request body larger than 16 KiB is rejected. A quote does not reserve inventory or create an order. See [ADR-0001](../adr/0001-local-demo.md).

## Security and qualification

No production authentication, payment, persistent storage or actual customer data. The current content-type prefix check and request timeout behavior are open work, not qualified security guarantees. `test/api.test.mjs` covers price authority, invalid items and HTTP routes; run `npm test`. The public GitHub qualification workflow uses a standard Node 22 runner. A passing application suite does not establish Qortara governance or production readiness.

Future behavior is tracked in [backlog](../backlog.md) and live [issues](https://github.com/Qortara-Demo/atlas-commerce-api/issues). Update this page, owning ADRs and the root README when architecture or behavior changes; preserve exact evidence in the approved runtime.
