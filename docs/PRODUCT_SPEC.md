# Product specification — RiderFleet

A delivery operations platform for rider assignment, delivery status, proof of delivery, zones, events, and cash-on-delivery reconciliation.

## Core modules
- Delivery workspace and its status lifecycle.
- Riders, Delivery events, Zones, Payouts, Proof of delivery.
- Dashboard counts, recent records, activity history.
- Search, status filtering, pagination, detail view.
- Related record creation/deletion and status actions.

## Initial statuses
pending, assigned, picked_up, in_transit, delivered, failed

## Custom fields
trackingCode: Tracking code (text), customerName: Customer (text), address: Delivery address (text), riderName: Assigned rider (text), codAmount: COD amount (number), scheduledAt: Scheduled date (date)
