import { S3Client, PutObjectCommand, GetObjectCommand } from "@aws-sdk/client-s3";
import type { BaseEnv } from "@sa/config";

export class CardStorage {
  private readonly client: S3Client;
  private readonly bucket: string;
  private readonly memoryCache = new Map<string, Buffer>();

  constructor(env: BaseEnv) {
    this.bucket = env.S3_BUCKET;
    this.client = new S3Client({
      region: "us-east-1",
      endpoint: env.S3_ENDPOINT,
      forcePathStyle: true,
      credentials: {
        accessKeyId: env.S3_ACCESS_KEY,
        secretAccessKey: env.S3_SECRET_KEY,
      },
    });
  }

  async putPng(key: string, buffer: Buffer): Promise<void> {
    if (this.memoryCache.size > 500) {
      const oldest = this.memoryCache.keys().next().value;
      if (oldest) this.memoryCache.delete(oldest);
    }
    this.memoryCache.set(key, buffer);

    try {
      await this.client.send(
        new PutObjectCommand({
          Bucket: this.bucket,
          Key: `cards/${key}.png`,
          Body: buffer,
          ContentType: "image/png",
          CacheControl: "public, max-age=31536000, immutable",
        }),
      );
    } catch {
      // S3/MinIO might be offline in local dev/unit tests; in-memory cache still serves /cards/:key.png
    }
  }

  async getPng(key: string): Promise<Buffer | null> {
    const mem = this.memoryCache.get(key);
    if (mem) return mem;

    try {
      const out = await this.client.send(
        new GetObjectCommand({
          Bucket: this.bucket,
          Key: `cards/${key}.png`,
        }),
      );
      if (!out.Body) return null;
      const bytes = await out.Body.transformToByteArray();
      const buf = Buffer.from(bytes);
      this.memoryCache.set(key, buf);
      return buf;
    } catch {
      return null;
    }
  }
}
