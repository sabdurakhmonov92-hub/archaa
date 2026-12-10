variable "env" { type = string }
variable "rate_limit_per_5min" { type = number default = 2000 }
output "waf_acl_id" { value = "waf-${var.env}-sirli-archa" }
