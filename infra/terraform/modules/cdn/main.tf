variable "env" { type = string }
variable "bucket_name" { type = string }
output "cdn_base_url" { value = "https://cdn-${var.env}.sirliarcha.uz" }
