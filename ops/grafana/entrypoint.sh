#!/usr/bin/env bash
# Starts Loki, Vector (Fly NATS log shipper), Grafana, and optionally the
# Cloudflare tunnel connector on loopback. Exits if any required daemon stops
# or health checks fail three times in a row so Fly restarts the Machine.
set -euo pipefail
umask 077

# The persistent volume is root-owned on first boot. Run all services as UID 472.
for dir in /data/grafana /data/loki /data/vector /run/secrets; do
  install -d -o 472 -g 472 -m 0700 "$dir"
done

printf '%s' "${FLY_NATS_CREDENTIALS:?}" | base64 -d > /run/secrets/fly-nats.json
chmod 0600 /run/secrets/fly-nats.json
chown 472:472 /run/secrets/fly-nats.json
unset FLY_NATS_CREDENTIALS

children=()
# Invoked by the EXIT trap.
# shellcheck disable=SC2329
stop() {
  trap - TERM INT
  if (( ${#children[@]} )); then
    kill -TERM "${children[@]}" 2>/dev/null || true
    kill -CONT "${children[@]}" 2>/dev/null || true
    for _ in {1..20}; do [[ -n "$(jobs -pr)" ]] || break; sleep 1; done
    kill -KILL "${children[@]}" 2>/dev/null || true
    wait || true
  fi
}
trap stop EXIT
trap 'exit 0' TERM INT

if [[ -n "${TUNNEL_TOKEN:-}" ]]; then
  # Behind Cloudflare Access: Grafana trusts the verified email header from the local connector only.
  export GF_AUTH_PROXY_ENABLED=true GF_AUTH_PROXY_HEADER_NAME=Cf-Access-Authenticated-User-Email
  export GF_AUTH_PROXY_HEADER_PROPERTY=email GF_AUTH_PROXY_AUTO_SIGN_UP=true GF_AUTH_PROXY_WHITELIST=127.0.0.1
  export GF_USERS_AUTO_ASSIGN_ORG_ROLE=Viewer GF_AUTH_DISABLE_LOGIN_FORM=true
  env -i PATH="$PATH" TUNNEL_TOKEN="$TUNNEL_TOKEN" su-exec 472:472 cloudflared tunnel --no-autoupdate run &
  children+=($!)
fi
unset TUNNEL_TOKEN

env -i PATH="$PATH" su-exec 472:472 loki -config.file=/etc/elopenmike/loki.yaml &
children+=($!)

env -i PATH="$PATH" su-exec 472:472 vector --config /etc/elopenmike/vector.yaml &
children+=($!)

export GF_SECURITY_ADMIN_PASSWORD="${GRAFANA_ADMIN_PASSWORD:?}"
export GF_SECURITY_SECRET_KEY="${GRAFANA_SECRET_KEY:?}"
unset GRAFANA_ADMIN_PASSWORD GRAFANA_SECRET_KEY

su-exec 472:472 /run.sh &
children+=($!)

# Loopback health watchdog (Fly checks require 0.0.0.0, which stays closed).
(
  sleep 60
  failures=0
  while sleep 30; do
    if wget -q -T 5 -O /dev/null "http://127.0.0.1:${GF_SERVER_HTTP_PORT:-3000}/api/health" \
      && wget -q -T 5 -O /dev/null "http://127.0.0.1:3100/ready"; then
      failures=0
    else
      failures=$((failures + 1))
    fi
    if (( failures >= 3 )); then
      echo "Observability stack health check failed; restarting." >&2
      exit 1
    fi
  done
) &
children+=($!)

wait -n "${children[@]}" || true
exit 1
