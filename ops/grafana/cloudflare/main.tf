# grafana.elopenmike.com: Cloudflare Access in front, a named tunnel to the Fly Machine behind.
# State, plans and tfvars stay out of git (.gitignore). The connector token goes to Fly secret TUNNEL_TOKEN.
terraform {
  required_providers {
    cloudflare = {
      source  = "cloudflare/cloudflare"
      version = "= 5.29.0"
    }
  }
}

variable "account_id" { type = string }
variable "zone_id" { type = string }
variable "team_name" { type = string }
variable "operator_emails" {
  type = set(string)
  validation {
    condition = length(var.operator_emails) > 0 && alltrue([
      for email in var.operator_emails : can(regex("^[A-Za-z0-9._+%-]+@[A-Za-z0-9.-]+[.][A-Za-z]{2,}$", email))
    ])
    error_message = "Use one or more exact individual email addresses."
  }
}

locals {
  grafana = "grafana.elopenmike.com"
}

resource "cloudflare_zero_trust_access_policy" "operators" {
  account_id = var.account_id
  name       = "elOpenMike operators"
  decision   = "allow"
  include    = [for email in sort(tolist(var.operator_emails)) : { email = { email = email } }]
}

resource "cloudflare_zero_trust_access_application" "grafana" {
  account_id       = var.account_id
  name             = "elOpenMike Grafana"
  type             = "self_hosted"
  domain           = local.grafana
  session_duration = "24h"
  policies = [{
    id         = cloudflare_zero_trust_access_policy.operators.id
    precedence = 1
  }]
}

resource "cloudflare_zero_trust_tunnel_cloudflared" "grafana" {
  account_id = var.account_id
  name       = "elopenmike-observability"
  config_src = "cloudflare"
}

resource "cloudflare_zero_trust_tunnel_cloudflared_config" "grafana" {
  account_id = var.account_id
  tunnel_id  = cloudflare_zero_trust_tunnel_cloudflared.grafana.id
  config = {
    ingress = [
      {
        hostname = local.grafana
        service  = "http://127.0.0.1:3000"
        # Verify the signed Access token before forwarding anything to Grafana.
        origin_request = { access = {
          required  = true
          team_name = var.team_name
          aud_tag   = [cloudflare_zero_trust_access_application.grafana.aud]
        } }
      },
      { service = "http_status:404" }
    ]
  }
}

resource "cloudflare_dns_record" "grafana" {
  zone_id    = var.zone_id
  name       = local.grafana
  type       = "CNAME"
  content    = "${cloudflare_zero_trust_tunnel_cloudflared.grafana.id}.cfargotunnel.com"
  proxied    = true
  ttl        = 1
  depends_on = [cloudflare_zero_trust_tunnel_cloudflared_config.grafana]
}
