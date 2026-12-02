import z from "zod"
import { protectedProcedure, router, workspaceProcedure } from "../../trpc"

import {
  changeSlugInputSchema,
  resolveSlugInputSchema,
} from "@figtree/modules/workspace/validators"

export const workspaceSlugRouter = router({
  changeSlug: workspaceProcedure
    .input(changeSlugInputSchema)
    .mutation(({ ctx, input }) => ctx.modules.slugs.change(ctx.actor, input)),

  // protectedProcedure on purpose: it runs when the slug in the URL is NOT a current workspace
  resolveSlug: protectedProcedure
    .input(resolveSlugInputSchema)
    .query(({ ctx, input }) =>
      ctx.modules.slugs.resolveRenamed(ctx.actor, input.slug)
    ),
  checkSlug: workspaceProcedure
    .input(changeSlugInputSchema)
    .output(z.object({ available: z.boolean() }))
    .query(async ({ ctx, input }) => ({
      available: await ctx.modules.slugs.checkAvailability(
        ctx.actor,
        input.slug
      ),
    })),
})
