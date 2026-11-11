import { protectedProcedure, router } from "../../trpc"
import { createWorkspaceInputSchema } from "@figtree/modules/workspace/validators"

export const workspaceRouter = router({
  create: protectedProcedure
    .input(createWorkspaceInputSchema)
    .mutation(({ ctx, input }) =>
      ctx.modules.workspace.create(ctx.actor, input)
    ),
})
