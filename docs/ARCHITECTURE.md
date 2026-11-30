# Architecture — RiderFleet

Browser UI → NestJS API → JWT guard → tenant-scoped service → Prisma → MySQL. Each organization owns its records, related records, and activity events. The project config defines valid statuses, actions, fields, and related module types.

## Workflow
pending → assigned → picked_up → in_transit → delivered → failed

## Related modules
Riders, Delivery events, Zones, Payouts, Proof of delivery


## Python analytics service

A private FastAPI sidecar in `python-service/` implements the domain calculator and product-specific analytics. The authenticated NestJS API calls it using `PYTHON_SERVICE_URL`; the browser never calls the Python service directly.
