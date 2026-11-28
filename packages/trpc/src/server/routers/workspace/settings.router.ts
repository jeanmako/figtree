import { router, workspaceProcedure } from "../../trpc"

import {
  changeCurrencyInputSchema,
  updateWorkspaceWithOrgSchema,
} from "@figtree/modules/workspace/validators"

export const workspaceSettingsRouter = router({
  updateGeneral: workspaceProcedure
    .input(updateWorkspaceWithOrgSchema)
    .mutation(({ ctx, input }) =>
      ctx.modules.workspaceSettings.updateGeneral(ctx.actor, input)
    ),
  changeCurrency: workspaceProcedure
    .input(changeCurrencyInputSchema)
    .mutation(({ ctx, input }) =>
      ctx.modules.workspaceSettings.changeCurrency(ctx.actor, input)
    ),
  generalSettings: workspaceProcedure.query(({ ctx }) =>
    ctx.modules.workspaceSettings.getGeneralSettings(ctx.actor)
  ),
})
