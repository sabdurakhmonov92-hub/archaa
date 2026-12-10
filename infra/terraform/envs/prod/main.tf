locals { env = "prod" }
module "vpc" { source = "../../modules/vpc" env = local.env }
module "k8s" { source = "../../modules/k8s" env = local.env vpc_id = module.vpc.vpc_id min_nodes = 12 max_nodes = 200 }
module "postgres" { source = "../../modules/postgres" env = local.env shard_clusters = 2 }
module "redis" { source = "../../modules/redis" env = local.env }
module "redpanda" { source = "../../modules/redpanda" env = local.env brokers_count = 5 }
module "clickhouse" { source = "../../modules/clickhouse" env = local.env }
module "s3" { source = "../../modules/s3" env = local.env }
module "cdn" { source = "../../modules/cdn" env = local.env bucket_name = module.s3.bucket_name }
module "waf" { source = "../../modules/waf" env = local.env rate_limit_per_5min = 5000 }
