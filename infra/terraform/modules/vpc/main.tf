variable "env" { type = string }
variable "cidr_block" { type = string default = "10.20.0.0/16" }

output "vpc_id" { value = "vpc-${var.env}-sirli-archa" }
output "private_subnet_ids" { value = ["subnet-${var.env}-a", "subnet-${var.env}-b", "subnet-${var.env}-c"] }
