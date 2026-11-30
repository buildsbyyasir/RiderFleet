export const tools = [
  {
    "key": "cod_reconciliation",
    "name": "Cash-on-delivery reconciliation",
    "description": "Reconcile expected and collected cash, expenses, and delivery completion.",
    "fields": [
      {
        "key": "expectedCash",
        "label": "Expected COD cash",
        "type": "number",
        "default": 18500
      },
      {
        "key": "collectedCash",
        "label": "Collected COD cash",
        "type": "number",
        "default": 17200
      },
      {
        "key": "expenses",
        "label": "Rider expenses",
        "type": "number",
        "default": 600
      },
      {
        "key": "assignedDeliveries",
        "label": "Assigned deliveries",
        "type": "number",
        "default": 40
      },
      {
        "key": "deliveredCount",
        "label": "Delivered count",
        "type": "number",
        "default": 36
      }
    ]
  }
] as const;
