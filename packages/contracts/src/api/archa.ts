import { z } from "zod";
import { SnowflakeIdSchema } from "../common/id.js";

export const TreeStageSchema = z.object({
  stage: z.number().int().min(0).max(3),
  label: z.string(),
  friendsCount: z.number().int().min(0),
  directFriendsCount: z.number().int().min(0),
  networkFriendsCount: z.number().int().min(0),
  /**
   * Pyramid/cascade progression:
   * 0..6: +1 friend character & ornament per friend
   * 7: Stage 1 (To'la archa) -> tree grows, more gifts, larger scene, snow starts
   * 10 (e.g. 7 direct + 3 from friends): Stage 2 (Yulduzli gulxan) -> star on top, bigger tree, bonfire lights up
   * 15: Stage 3 (Bayram raqsi) -> friends link & dance/sing New Year song around tree
   */
  nextMilestone: z.number().int(),
  snowEnabled: z.boolean(),
  starUnlocked: z.boolean(),
  bonfireUnlocked: z.boolean(),
  danceUnlocked: z.boolean(),
});

export const CircleFriendSlotSchema = z.object({
  slotIndex: z.number().int().min(0),
  filled: z.boolean(),
  userId: SnowflakeIdSchema.nullable(),
  name: z.string().nullable(),
  username: z.string().nullable(),
  avatarColor: z.string(),
  score: z.number().int().nullable(),
  wordLabel: z.string().nullable(),
  joinedAt: z.string().datetime().nullable(),
});

export const CircleStateResponseSchema = z.object({
  ownerId: SnowflakeIdSchema,
  ownerName: z.string(),
  archType: z.string(),
  progression: TreeStageSchema,
  slots: z.array(CircleFriendSlotSchema),
  inviteLink: z.string(),
  etag: z.string(),
});

export const SelectTreeRequestSchema = z.object({
  treeSlug: z.string().min(1).max(64),
});

export type TreeStage = z.infer<typeof TreeStageSchema>;
export type CircleFriendSlot = z.infer<typeof CircleFriendSlotSchema>;
export type CircleStateResponse = z.infer<typeof CircleStateResponseSchema>;
export type SelectTreeRequest = z.infer<typeof SelectTreeRequestSchema>;
