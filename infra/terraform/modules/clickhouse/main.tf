variable "env" { type = string }
output "clickhouse_http_url" { value = "http://clickhouse.${var.env}.sirli-archa.internal:8123" }
