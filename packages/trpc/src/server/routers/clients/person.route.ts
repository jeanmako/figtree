import { workspaceProcedure, router } from "../../trpc"
import {
  personUpdateSchema,
  peopleSearchSchema,
  personIdSchema,
} from "@figtree/modules/clients/validators"

export const personRouter = router({
  get: workspaceProcedure
    .input(personIdSchema)
    .query(({ ctx, input }) => ctx.modules.person.get(ctx.actor, input.id)),
  search: workspaceProcedure
    .input(peopleSearchSchema)
    .query(({ ctx, input }) => ctx.modules.person.search(ctx.actor, input)),
  update: workspaceProcedure
    .input(personUpdateSchema)
    .mutation(({ ctx, input }) =>
      ctx.modules.person.update(ctx.actor, input.id, input.patch)
    ),
})
