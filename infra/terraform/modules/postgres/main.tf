variable "env" { type = string }
variable "shard_clusters" { type = number default = 2 }
variable "instance_class" { type = string default = "db.r7g.2xlarge" }

output "global_endpoint" { value = "pg-global.${var.env}.sirli-archa.internal:5432" }
output "vault_endpoint" { value = "pg-vault.${var.env}.sirli-archa.internal:5432" }
output "shard_endpoints" {
  value = [for i in range(var.shard_clusters) : "pg-shard-${i}.${var.env}.sirli-archa.internal:5432"]
}
