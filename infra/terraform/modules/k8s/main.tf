variable "env" { type = string }
variable "vpc_id" { type = string }
variable "min_nodes" { type = number default = 3 }
variable "max_nodes" { type = number default = 120 }

output "cluster_name" { value = "eks-${var.env}-sirli-archa" }
