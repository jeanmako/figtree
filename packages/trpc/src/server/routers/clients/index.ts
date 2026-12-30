import { mergeRouters } from "../../trpc"
import { clientRouter } from "./client.route"
import { personRouter } from "./person.route"
import { companyContactRouter } from "./company-contact.route"

export const clientsRouter = mergeRouters(
  clientRouter,
  personRouter,
  companyContactRouter
)
