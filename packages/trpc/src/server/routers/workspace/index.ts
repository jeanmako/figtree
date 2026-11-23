import { protectedProcedure, router, workspaceProcedure } from "../../trpc"
import {
  changeCurrencyInputSchema,
  createWorkspaceInputSchema,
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
  current: workspaceProcedure.query(({ ctx }) =>
    ctx.modules.workspace.getCurrent(ctx.actor)
  ),
})
