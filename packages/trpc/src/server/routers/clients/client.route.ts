import { workspaceProcedure, router } from "../../trpc"
import {
  clientsListSchema,
  clientIdSchema,
  individualClientCreateSchema,
  companyClientCreateSchema,
  clientUpdateSchema,
} from "@figtree/modules/clients/validators"

export const clientRouter = router({
  list: workspaceProcedure
    .input(clientsListSchema)
    .query(({ ctx, input }) => ctx.modules.client.list(ctx.actor, input)),
  get: workspaceProcedure
    .input(clientIdSchema)
    .query(({ ctx, input }) => ctx.modules.client.get(ctx.actor, input.id)),
  createIndividual: workspaceProcedure
    .input(individualClientCreateSchema)
    .mutation(({ ctx, input }) =>
      ctx.modules.client.createIndividual(ctx.actor, input)
    ),
  createCompany: workspaceProcedure
    .input(companyClientCreateSchema)
    .mutation(({ ctx, input }) =>
      ctx.modules.client.createCompany(ctx.actor, input)
    ),
  update: workspaceProcedure
    .input(clientUpdateSchema)
    .mutation(({ ctx, input }) =>
      ctx.modules.client.update(ctx.actor, input.id, input.patch)
    ),
  archive: workspaceProcedure
    .input(clientIdSchema)
    .mutation(({ ctx, input }) =>
      ctx.modules.client.archive(ctx.actor, input.id)
    ),
  unarchive: workspaceProcedure
    .input(clientIdSchema)
    .mutation(({ ctx, input }) =>
      ctx.modules.client.unarchive(ctx.actor, input.id)
    ),
})
