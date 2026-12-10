variable "env" { type = string }
output "bucket_name" { value = "sirli-archa-${var.env}" }
