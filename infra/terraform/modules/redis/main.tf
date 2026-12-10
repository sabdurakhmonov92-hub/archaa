variable "env" { type = string }
variable "node_type" { type = string default = "cache.r7g.xlarge" }

output "cache_url" { value = "redis://valkey-cache.${var.env}.sirli-archa.internal:6379/0" }
output "state_url" { value = "redis://valkey-state.${var.env}.sirli-archa.internal:6379/0" }
