import { withTransaction, writeOutboxEvent, type DbClients } from "@sa/db";
import type { TeamKind } from "@sa/contracts";
import { buildTeamScoreChangedEvent } from "./events.js";
import type { TeamRecord } from "./types.js";

export async function listGlobalTeams(
  db: DbClients,
  kind?: TeamKind,
): Promise<TeamRecord[]> {
  const res = kind
    ? await db.global.query<{
        team_id: string;
        kind: TeamKind;
        name: string;
        region: string | null;
        score: string;
        members_count: number;
      }>(
        `SELECT team_id::text, kind, name, region, score::text, members_count
         FROM global_teams WHERE kind = $1 ORDER BY score DESC, team_id ASC`,
        [kind],
      )
    : await db.global.query<{
        team_id: string;
        kind: TeamKind;
        name: string;
        region: string | null;
        score: string;
        members_count: number;
      }>(
        `SELECT team_id::text, kind, name, region, score::text, members_count
         FROM global_teams ORDER BY score DESC, team_id ASC`,
      );

  return res.rows.map((r) => ({
    teamId: r.team_id,
    kind: r.kind,
    name: r.name,
    region: r.region,
    score: Number(r.score),
    membersCount: r.members_count,
  }));
}

export async function findUserJoinedTeamIds(db: DbClients, userId: string): Promise<string[]> {
  const pool = db.router.getPoolForId(userId);
  const res = await pool.query<{ team_id: string }>(
    `SELECT team_id::text FROM team_members WHERE user_id = $1`,
    [userId],
  );
  return res.rows.map((r) => r.team_id);
}

export async function joinTeamTx(
  db: DbClients,
  userId: string,
  teamId: string,
  campaignId: number,
): Promise<{ score: number; joined: boolean }> {
  const teamRes = await db.global.query<{ team_id: string; score: string }>(
    `SELECT team_id::text, score::text FROM global_teams WHERE team_id = $1`,
    [teamId],
  );
  const team = teamRes.rows[0];
  if (!team) {
    throw new Error("Team not found");
  }

  const pool = db.router.getPoolForId(userId);
  const newlyJoined = await withTransaction(pool, async (client) => {
    const res = await client.query(
      `INSERT INTO team_members (team_id, user_id)
       VALUES ($1, $2)
       ON CONFLICT (team_id, user_id) DO NOTHING
       RETURNING team_id`,
      [teamId, userId],
    );
    if ((res.rowCount ?? 0) > 0) {
      const ev = buildTeamScoreChangedEvent({
        campaignId,
        actorId: userId,
        teamId,
        delta: 10,
      });
      await writeOutboxEvent(client, ev.topic, ev.partitionKey, ev.envelope);
      return true;
    }
    return false;
  });

  if (newlyJoined) {
    const upd = await db.global.query<{ score: string }>(
      `UPDATE global_teams
       SET score = score + 10, members_count = members_count + 1
       WHERE team_id = $1
       RETURNING score::text`,
      [teamId],
    );
    return { score: Number(upd.rows[0]?.score ?? team.score), joined: true };
  }

  return { score: Number(team.score), joined: true };
}

export async function addScoreToUserTeams(
  db: DbClients,
  userId: string,
  delta: number,
): Promise<void> {
  const teamIds = await findUserJoinedTeamIds(db, userId);
  if (teamIds.length === 0) return;
  await db.global.query(
    `UPDATE global_teams SET score = score + $2 WHERE team_id = ANY($1::bigint[])`,
    [teamIds, delta],
  );
}
