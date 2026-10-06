import { relations } from "drizzle-orm"
import {
  businessEntity,
  workspaceServiceType,
  workspace,
  workspacePolicy,
} from "./models/workspace"
import { organization, member } from "./models/organization"

// WORKSPACE RELATIONS

export const workspaceRelations = relations(workspace, ({ many, one }) => ({
  serviceTypes: many(workspaceServiceType),
  businessEntities: many(businessEntity),
  organization: one(organization, {
    fields: [workspace.id],
    references: [organization.id],
  }),
  accountOwner: one(member, {
    fields: [workspace.accountOwnerId],
    references: [member.id],
  }),
  workspacePolicies: many(workspacePolicy),
}))

export const businessEntityRelations = relations(businessEntity, ({ one }) => ({
  workspace: one(workspace, {
    fields: [businessEntity.workspaceId],
    references: [workspace.id],
  }),
}))

export const workspaceServiceTypeRelations = relations(
  workspaceServiceType,
  ({ one }) => ({
    workspace: one(workspace, {
      fields: [workspaceServiceType.workspaceId],
      references: [workspace.id],
    }),
  })
)

export const workspacePolicyRelations = relations(
  workspacePolicy,
  ({ one }) => ({
    workspace: one(workspace, {
      fields: [workspacePolicy.workspaceId],
      references: [workspace.id],
    }),
  })
)

// ORGANIZATION RELATIONS

export const organizationRelations = relations(organization, ({ one }) => ({
  workspaces: one(workspace),
  // The rest of the relations are already handled by Better Auth
}))

export const memberRelations = relations(member, ({ one }) => ({
  workspaceOwner: one(workspace),
}))
