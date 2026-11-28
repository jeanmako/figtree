import { protectedProcedure, router, workspaceProcedure } from "../../trpc"
import {
  changeCurrencyInputSchema,
  changeSlugInputSchema,
  createWorkspaceInputSchema,
  resolveSlugInputSchema,
  updateWorkspaceWithOrgSchema,
} from "@figtree/modules/workspace/validators"

export const workspaceRouter = router({
  create: protectedProcedure
    .input(createWorkspaceInputSchema)
    .mutation(({ ctx, input }) =>
      ctx.modules.workspace.create(ctx.actor, input)
    ),
  updateGeneral: workspaceProcedure
    .input(updateWorkspaceWithOrgSchema)
    .mutation(({ ctx, input }) =>
      ctx.modules.workspace.updateGeneral(ctx.actor, input)
    ),
  changeCurrency: workspaceProcedure
    .input(changeCurrencyInputSchema)
    .mutation(({ ctx, input }) =>
      ctx.modules.workspace.changeCurrency(ctx.actor, input)
    ),
  changeSlug: workspaceProcedure
    .input(changeSlugInputSchema)
    .mutation(({ ctx, input }) =>
      ctx.modules.workspace.changeSlug(ctx.actor, input)
    ),

  // protectedProcedure on purpose: it runs when the slug in the URL is NOT a current workspace
  resolveSlug: protectedProcedure
    .input(resolveSlugInputSchema)
    .query(({ ctx, input }) =>
      ctx.modules.workspace.resolveRenamedSlug(ctx.actor, input.slug)
    ),
  current: workspaceProcedure.query(({ ctx }) =>
    ctx.modules.workspace.getCurrent(ctx.actor)
  ),
  generalSettings: workspaceProcedure.query(({ ctx }) =>
    ctx.modules.workspace.getGeneralSettings(ctx.actor)
  ),
})
