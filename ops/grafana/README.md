# elOpenMike Observability (Grafana + Loki + Vector on Fly.io)

`elopenmike` emits cookieless, non-PII first-party interaction events via `POST /api/telemetry` (`src/app/api/telemetry/route.ts`). Every accepted event is validated against a closed schema (`src/lib/telemetry/events.ts`) and emitted as a single structured JSON line (`event: "elopenmike_usage"`) to stdout.

No cookies, IP addresses, User-Agent strings, free-text inputs, or third-party client SDKs are used. Client-side emission respects `navigator.doNotTrack === "1"` and uses `navigator.sendBeacon` so outbound and PDF clicks do not drop events.

## Production architecture (`elopenmike-observability`)

One always-on Fly Machine (`elopenmike-observability` in `iad`, `shared-cpu-1x`, 1 GB RAM, 3 GB encrypted volume `/data`) runs:

- **Vector** — subscribes directly to Fly's private NATS log bus (`nats://[fdaa::3]:4223`, subject `logs.elopenmike.>`), validates `event == "elopenmike_usage"` against the allowlisted fields, and writes to local Loki with disk buffering.
- **Loki** — loopback-only (`127.0.0.1:3100`), TSDB v13 on `/data/loki`, 30-day (`720h`) retention.
- **Grafana** — loopback-only (`127.0.0.1:3000`), provisioned with datasource `elopenmike-loki` and home dashboard [elopenmike-usage.json](dashboards/elopenmike-usage.json).
- **Cloudflared** — starts automatically when `TUNNEL_TOKEN` is set, exposing `https://grafana.elopenmike.com` exclusively behind Cloudflare Access (`Cf-Access-Authenticated-User-Email` auth proxy).

## Deploying / updating `elopenmike-observability`

1. Create the Fly app in the same `personal` org as `elopenmike`:

```sh
fly apps create elopenmike-observability --org personal
```

2. Create a bounded read-only Fly org token for NATS log shipping and stage secrets:

```sh
NATS_TOKEN="$(fly tokens create readonly -o personal -n elopenmike-observability-logs -x 8760h)"
FLY_NATS_CREDENTIALS="$(printf '{"org":"personal","token":"%s"}' "$NATS_TOKEN" | base64 | tr -d '\n')"
printf 'GRAFANA_ADMIN_PASSWORD=%s\nGRAFANA_SECRET_KEY=%s\nFLY_NATS_CREDENTIALS=%s\n' \
  "$(openssl rand -hex 24)" \
  "$(openssl rand -hex 32)" \
  "$FLY_NATS_CREDENTIALS" | fly secrets import --stage -a elopenmike-observability
```

3. Deploy from `ops/grafana`:

```sh
cd ops/grafana && fly deploy --ha=false --strategy immediate
```

4. Verify locally over Fly SSH (or `fly proxy 3432:3000 -a elopenmike-observability`):

```sh
fly ssh console -a elopenmike-observability -C "wget -qO- http://127.0.0.1:3000/api/health && echo && wget -qO- http://127.0.0.1:3100/ready"
```

## Connecting `https://grafana.elopenmike.com` via Cloudflare Access

Apply [cloudflare/main.tf](cloudflare/main.tf) with OpenTofu/Terraform (or create a Cloudflare Zero Trust Tunnel named `elopenmike-observability` pointing `grafana.elopenmike.com` → `http://127.0.0.1:3000` behind an Access policy allowing your email), then set the connector token:

```sh
fly secrets set -a elopenmike-observability TUNNEL_TOKEN="<cloudflare-tunnel-token>"
```

When `TUNNEL_TOKEN` is set, `entrypoint.sh` automatically starts `cloudflared` and switches Grafana to Cloudflare Access proxy authentication (`Cf-Access-Authenticated-User-Email`).

## Alternative: Direct Loki push from `elopenmike`

If you ever want `elopenmike` to push directly to an external Loki endpoint without the NATS shipper, set `LOKI_PUSH_URL` (plus `LOKI_USER`/`LOKI_PASSWORD` or `LOKI_BEARER_TOKEN`) on the `elopenmike` Fly app.

## Disabling telemetry

Set `ELOPENMIKE_TELEMETRY=0` on `elopenmike` to silence stdout emission and Loki forwarding while keeping `POST /api/telemetry` returning `204`.

