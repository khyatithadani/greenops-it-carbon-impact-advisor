import '@servicenow/sdk/global'
import { Role } from '@servicenow/sdk/core'

// GreenOps viewer role - read-only access to logs and workspace
export const x_1119239_greenops_viewer = Role({
    $id: Now.ID['greenops_viewer_role'],
    name: 'x_1119239_greenops.viewer',
    description: 'Read-only on logs and workspace',
})

// GreenOps admin role - full access, inherits from itil
export const x_1119239_greenops_admin = Role({
    $id: Now.ID['greenops_admin_role'],
    name: 'x_1119239_greenops.admin',
    description: 'Full access',
    contains_roles: ["282bf1fac6112285017366cb5f867469"], // itil role sys_id
})