# Atlas Commerce API

A small, fictional application in Qortara-Demo used to exercise actual software delivery, evidence and repository governance. It is not a production commerce service or the Qortara SDLC demo application.

## Run locally

Requires Node.js 22 or later. No third-party runtime dependencies.

Run the API from this repository:

```sh
npm test
npm start
```

API: http://127.0.0.1:4100. Endpoints: GET /health, GET /v1/products, POST /v1/quotes. Prices are server-owned integer cents. No real purchases, customer records, payments or persistent orders.

## Architecture and maintenance

- [Architecture index](ARCHITECTURE_INDEX.md) and [canonical owner register](docs/README.md).
- [Runtime and interface overview](docs/architecture/overview.md).
- [Local demonstration ADR](docs/adr/0001-local-demo.md) (proposed).
- [Governance](GOVERNANCE.md), [security](SECURITY.md) and [repository preparation](docs/governance-preparation.md).
- Companion: [atlas-storefront](https://github.com/Qortara-Demo/atlas-storefront).

Changes must keep the README, architectural owners, ADRs, tests and applicable issue records consistent. Existing public standard-runner CI runs application tests; full Qortara qualification and acceptance of the proposed governance procedures remain outstanding ([#1](https://github.com/Qortara-Demo/atlas-commerce-api/issues/1)). Public visibility is not a license grant or permission to expose sensitive evidence.
