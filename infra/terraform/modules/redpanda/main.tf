variable "env" { type = string }
variable "brokers_count" { type = number default = 3 }

output "bootstrap_brokers" {
  value = join(",", [for i in range(var.brokers_count) : "redpanda-${i}.${var.env}.sirli-archa.internal:9092"])
}
