# elOpenMike Usage Telemetry in Grafana

`elopenmike` emits cookieless, non-PII first-party interaction events via `POST /api/telemetry` (`src/app/api/telemetry/route.ts`). Every accepted event is validated against a closed schema (`src/lib/telemetry/events.ts`) and emitted as a single structured JSON line (`event: "elopenmike_usage"`) to stdout.

No cookies, IP addresses, User-Agent strings, free-text inputs, or third-party client SDKs are used. Client-side emission respects `navigator.doNotTrack === "1"` and uses `navigator.sendBeacon` so outbound/PDF clicks do not drop events.

## Option 1 — Existing Fly.io Grafana + Loki + Vector stack (Recommended)

Because `elopenmike` runs on Fly.io (`app = "elopenmike"`), stdout JSON lines automatically stream to your Fly org NATS bus on subject `logs.elopenmike.>`.

1. Merge the source/transform block from [vector-elopenmike.yaml](vector-elopenmike.yaml) into your existing Grafana/Loki Vector shipper on Fly.io.
2. Import [dashboards/elopenmike-usage.json](dashboards/elopenmike-usage.json) into Grafana and pick your Loki datasource in the top dropdown.

## Option 2 — Direct Loki push (Grafana Cloud or standalone Loki)

If you prefer pushing directly from the `elopenmike` Fly Machine without NATS shipping, set Fly secrets:

```sh
fly secrets set -a elopenmike \
  LOKI_PUSH_URL="https://<your-loki-host>/loki/api/v1/push" \
  LOKI_USER="<grafana-cloud-user-id>" \
  LOKI_PASSWORD="<grafana-cloud-api-token>"
# Or use LOKI_BEARER_TOKEN for a bearer-authenticated Loki proxy.
```

Then import [dashboards/elopenmike-usage.json](dashboards/elopenmike-usage.json) in Grafana.

## Disabling telemetry

Set `ELOPENMIKE_TELEMETRY=0` to silence stdout emission and Loki forwarding while keeping `POST /api/telemetry` returning `204`.
