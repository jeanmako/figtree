import { protectedProcedure, router, workspaceProcedure } from "../../trpc"
import { createWorkspaceInputSchema } from "@figtree/modules/workspace/validators"

export const workspaceCoreRouter = router({
  create: protectedProcedure
    .input(createWorkspaceInputSchema)
    .mutation(({ ctx, input }) =>
      ctx.modules.workspace.create(ctx.actor, input)
    ),
  current: workspaceProcedure.query(({ ctx }) =>
    ctx.modules.workspace.getCurrent(ctx.actor)
  ),
})
