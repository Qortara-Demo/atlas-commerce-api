# API architecture

`src/catalog.mjs` owns the fictional catalog and quote validation. `src/server.mjs` owns HTTP routing. `GET /health`, `GET /v1/products`, `POST /v1/quotes` with `{ "items": [{"id":"atlas-mug","quantity":1}] }`. Responses use integer cents. No inventory reservation, payment or order persistence. Requests bind loopback and are not production-authenticated.
