export const project = {
  "name": "RiderFleet",
  "tagline": "Dispatch, track, and reconcile last-mile deliveries.",
  "description": "A delivery operations platform for rider assignment, delivery status, proof of delivery, zones, events, and cash-on-delivery reconciliation.",
  "entity": "Delivery",
  "plural": "Deliveries",
  "statuses": [
    "pending",
    "assigned",
    "picked_up",
    "in_transit",
    "delivered",
    "failed"
  ],
  "defaultStatus": "pending",
  "actions": [
    {
      "key": "assign",
      "label": "Assign",
      "status": "assigned"
    },
    {
      "key": "pickup",
      "label": "Pickup",
      "status": "picked_up"
    },
    {
      "key": "dispatch",
      "label": "Dispatch",
      "status": "in_transit"
    },
    {
      "key": "deliver",
      "label": "Deliver",
      "status": "delivered"
    },
    {
      "key": "fail",
      "label": "Fail",
      "status": "failed"
    }
  ],
  "fields": [
    {
      "key": "trackingCode",
      "label": "Tracking code",
      "type": "text"
    },
    {
      "key": "customerName",
      "label": "Customer",
      "type": "text"
    },
    {
      "key": "address",
      "label": "Delivery address",
      "type": "text"
    },
    {
      "key": "riderName",
      "label": "Assigned rider",
      "type": "text"
    },
    {
      "key": "codAmount",
      "label": "COD amount",
      "type": "number"
    },
    {
      "key": "scheduledAt",
      "label": "Scheduled date",
      "type": "date"
    }
  ],
  "children": [
    "Riders",
    "Delivery events",
    "Zones",
    "Payouts",
    "Proof of delivery"
  ],
  "delegate": "delivery"
} as const;
