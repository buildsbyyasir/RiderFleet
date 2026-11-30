# RiderFleet Python Service

**Purpose:** Delivery COD reconciliation and straight-line stop ordering.

A dedicated FastAPI service for cod reconciliation and straight-line multi-stop route ordering.

## Requirements

- Python 3.11+

## Run locally

```bash
python -m venv .venv
# Windows: .venv\Scripts\activate
# macOS/Linux: source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

## API

- `GET /health`
- `GET /api/v1/capabilities`
- `POST /api/v1/tools/execute` with `{"tool":"cod_reconciliation","input":{...}}`
- `POST /api/v1/analytics/{action}` with `{"data":{...}}`
- OpenAPI docs: `/docs`

Run tests:

```bash
pytest -q
```

This service is called by the NestJS API for the product's business calculator. Keep it on a private network; do not expose it publicly without authentication, rate limiting, and request logging.

Route ordering: `POST /api/v1/analytics/route-order` uses nearest-neighbour and straight-line distance; it is not road routing.
