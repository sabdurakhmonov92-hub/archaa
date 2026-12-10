import { withTransaction, writeOutboxEvent, type DbClients } from "@sa/db";
import { computeLogicalShardFromTgId } from "@sa/db";
import { buildGroupJoinedEvent } from "./events.js";
import type { ChatGroupRecord } from "./types.js";

function getPoolForChat(db: DbClients, chatId: string) {
  const shard = computeLogicalShardFromTgId(chatId);
  return db.router.getPoolForShard(shard);
}

export async function findChatGroup(
  db: DbClients,
  chatId: string,
): Promise<ChatGroupRecord | null> {
  const pool = getPoolForChat(db, chatId);
  const res = await pool.query<{
    chat_id: string;
    chat_type: ChatGroupRecord["chatType"];
    title: string;
    settings: { enabled: boolean; dailyDigest: boolean };
    score: string;
    updated_at: Date;
  }>(
    `SELECT chat_id, chat_type, title, settings, score::text, updated_at
     FROM chat_groups WHERE chat_id = $1`,
    [chatId],
  );
  const r = res.rows[0];
  if (!r) return null;
  return {
    chatId: r.chat_id,
    chatType: r.chat_type,
    title: r.title,
    settings: r.settings,
    score: Number(r.score),
    updatedAt: r.updated_at.toISOString(),
  };
}

export async function upsertChatGroupTx(
  db: DbClients,
  params: {
    campaignId: number;
    actorId: string;
    chatId: string;
    chatType: ChatGroupRecord["chatType"];
    title: string;
    settings: { enabled: boolean; dailyDigest: boolean };
  },
): Promise<ChatGroupRecord> {
  const pool = getPoolForChat(db, params.chatId);
  return withTransaction(pool, async (client) => {
    const res = await client.query<{
      chat_id: string;
      chat_type: ChatGroupRecord["chatType"];
      title: string;
      settings: { enabled: boolean; dailyDigest: boolean };
      score: string;
      updated_at: Date;
    }>(
      `INSERT INTO chat_groups (chat_id, chat_type, title, settings, score, updated_at)
       VALUES ($1, $2, $3, $4::jsonb, 10, NOW())
       ON CONFLICT (chat_id) DO UPDATE SET
         title = EXCLUDED.title,
         settings = EXCLUDED.settings,
         updated_at = NOW()
       RETURNING chat_id, chat_type, title, settings, score::text, updated_at`,
      [params.chatId, params.chatType, params.title, JSON.stringify(params.settings)],
    );

    const ev = buildGroupJoinedEvent({
      campaignId: params.campaignId,
      actorId: params.actorId,
      chatId: params.chatId,
      chatType: params.chatType,
    });
    await writeOutboxEvent(client, ev.topic, ev.partitionKey, ev.envelope);

    const r = res.rows[0]!;
    return {
      chatId: r.chat_id,
      chatType: r.chat_type,
      title: r.title,
      settings: r.settings,
      score: Number(r.score),
      updatedAt: r.updated_at.toISOString(),
    };
  });
}

export async function incrementChatGroupScore(
  db: DbClients,
  chatId: string,
  delta: number,
): Promise<void> {
  const pool = getPoolForChat(db, chatId);
  await pool.query(
    `UPDATE chat_groups SET score = score + $2, updated_at = NOW() WHERE chat_id = $1`,
    [chatId, delta],
  );
}
