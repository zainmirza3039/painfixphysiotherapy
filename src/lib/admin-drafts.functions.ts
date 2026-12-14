import { createServerFn } from "@tanstack/react-start";
import type { SupabaseClient } from "@supabase/supabase-js";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

export type AdminDraftJson =
  | string
  | number
  | boolean
  | null
  | AdminDraftJson[]
  | { [key: string]: AdminDraftJson };
export type AdminDraftPayload = Record<string, AdminDraftJson>;

const jsonValueSchema: z.ZodType<AdminDraftJson> = z.lazy(() =>
  z.union([
    z.string(),
    z.number(),
    z.boolean(),
    z.null(),
    z.array(jsonValueSchema),
    z.record(z.string(), jsonValueSchema),
  ]),
);
const keySchema = z
  .string()
  .trim()
  .min(1)
  .max(180)
  .regex(/^[a-z0-9:_-]+$/i);
const draftSchema = z
  .object({
    key: keySchema,
    payload: z.record(z.string(), jsonValueSchema),
  })
  .strict();

type Context = { supabase: unknown; userId: string };
const database = (context: Context) => context.supabase as SupabaseClient;

export const getAdminFormDraft = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input) => z.object({ key: keySchema }).strict().parse(input))
  .handler(async ({ data, context }) => {
    const { data: row, error } = await database(context)
      .from("admin_form_drafts")
      .select("payload,updated_at")
      .eq("owner_id", context.userId)
      .eq("draft_key", data.key)
      .gt("expires_at", new Date().toISOString())
      .maybeSingle();
    if (error) throw new Error("Unable to recover saved draft");
    return row as { payload: AdminDraftPayload; updated_at: string } | null;
  });

export const saveAdminFormDraft = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input) => draftSchema.parse(input))
  .handler(async ({ data, context }) => {
    const db = database(context);
    const now = new Date().toISOString();
    const { error: cleanupError } = await db
      .from("admin_form_drafts")
      .delete()
      .eq("owner_id", context.userId)
      .lt("expires_at", now);
    if (cleanupError) throw new Error("Unable to save form draft");
    const expiresAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString();
    const { error } = await db.from("admin_form_drafts").upsert(
      {
        owner_id: context.userId,
        draft_key: data.key,
        payload: data.payload,
        expires_at: expiresAt,
        updated_at: now,
      },
      { onConflict: "owner_id,draft_key" },
    );
    if (error) throw new Error("Unable to save form draft");
    return { saved: true };
  });

export const deleteAdminFormDraft = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input) => z.object({ key: keySchema }).strict().parse(input))
  .handler(async ({ data, context }) => {
    const { error } = await database(context)
      .from("admin_form_drafts")
      .delete()
      .eq("owner_id", context.userId)
      .eq("draft_key", data.key);
    if (error) throw new Error("Unable to discard saved draft");
    return { deleted: true };
  });
