import { z } from "zod"
import { WorkspaceCreateSchema } from "@figtree/db/schemas"

export const workspaceOutputSchema = z.object({
  id: z.string(),
  status: z.enum(["active", "archived"]),
  industry: z.string(),
  businessStage: z.string(),
  goals: z.array(z.string()),
  engagementModel: z.array(z.string()),
  contactEmail: z.email(),
  email: z.email(),
  timezone: z.string(),
  currencyCode: z.string(),
  countryCode: z.string(),
  setupRequired: z.boolean(),
  createdAt: z.date(),
  updatedAt: z.date(),
})

export const createWorkspaceOutputSchema = WorkspaceCreateSchema.pick({
  status: true,
  industry: true,
  email: true,
  contactEmail: true,
  countryCode: true,
  currencyCode: true,
  timezone: true,
  createdAt: true,
  setupRequired: true,
})
