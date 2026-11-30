# RiderFleet domain tool

Cash-on-delivery reconciliation: Reconcile expected and collected cash, expenses, and delivery completion.

Endpoint: `POST /api/tools/execute` with `{"tool": "cod_reconciliation", "input": {"expectedCash": 18500, "collectedCash": 17200, "expenses": 600, "assignedDeliveries": 40, "deliveredCount": 36}}`. Authenticated workspace token required.
