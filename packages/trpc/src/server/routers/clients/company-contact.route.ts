import {
  companyContactAddSchema,
  companyContactIdSchema,
  companyContactsListSchema,
  companyContactUpdateSchema,
} from "@figtree/modules/clients/validators"
import { workspaceProcedure, router } from "../../trpc"

export const companyContactRouter = router({
  list: workspaceProcedure
    .input(companyContactsListSchema)
    .query(({ ctx, input }) =>
      ctx.modules.companyContact.list(ctx.actor, input)
    ),
  add: workspaceProcedure
    .input(companyContactAddSchema)
    .mutation(({ ctx, input }) =>
      ctx.modules.companyContact.add(ctx.actor, input)
    ),
  update: workspaceProcedure
    .input(companyContactUpdateSchema)
    .mutation(({ ctx, input }) =>
      ctx.modules.companyContact.update(ctx.actor, input.id, input.patch)
    ),
  archive: workspaceProcedure
    .input(companyContactIdSchema)
    .mutation(({ ctx, input }) =>
      ctx.modules.companyContact.archive(ctx.actor, input.id)
    ),
})
