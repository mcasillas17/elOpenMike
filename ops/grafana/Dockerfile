FROM timberio/vector:0.62.0-alpine@sha256:149c77c09aabf16a3aa543abf9cea2e2152c1d9a7d4a45669fe7ad05f4ed8b27 AS vector
FROM grafana/loki:3.7.10@sha256:b43c257ccfc925d4a50b8717cac61a3b51df8c48d01847936057e5c4075a24a7 AS loki
FROM cloudflare/cloudflared:2026.11.1@sha256:e613aadbc2d9511785d2e67a86b0c8ac18dd63a3f9af0d06faf04cbfdcb35f2d AS tunnel
FROM grafana/grafana:13.3.1@sha256:0615ec4fbd4072004b7d86b46ded63013a74b7d6eb1119273dd89e8fa25c13cf

USER root
RUN apk add --no-cache bash su-exec

COPY --from=vector /usr/local/bin/vector /usr/local/bin/vector
COPY --from=loki /usr/bin/loki /usr/local/bin/loki
COPY --from=tunnel /usr/local/bin/cloudflared /usr/local/bin/cloudflared

COPY dashboards /etc/elopenmike/dashboards
COPY provisioning /etc/grafana/provisioning
COPY loki.yaml vector.yaml /etc/elopenmike/
COPY entrypoint.sh /usr/local/bin/start-observability
RUN chmod -R a+rX /etc/elopenmike /etc/grafana/provisioning \
 && chmod 0755 /usr/local/bin/start-observability

ENV GF_SERVER_HTTP_ADDR=127.0.0.1 \
    GF_SERVER_HTTP_PORT=3000 \
    GF_SERVER_ROOT_URL=https://grafana.elopenmike.com \
    GF_PATHS_DATA=/data/grafana \
    GF_PATHS_PLUGINS=/data/grafana/plugins \
    GF_DASHBOARDS_DEFAULT_HOME_DASHBOARD_PATH=/etc/elopenmike/dashboards/elopenmike-usage.json \
    GF_AUTH_ANONYMOUS_ENABLED=false \
    GF_USERS_ALLOW_SIGN_UP=false \
    GF_USERS_VIEWERS_CAN_EDIT=false \
    GF_ANALYTICS_REPORTING_ENABLED=false \
    GF_SECURITY_COOKIE_SECURE=true

ENTRYPOINT ["/usr/local/bin/start-observability"]
