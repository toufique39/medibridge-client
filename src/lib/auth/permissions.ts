
import { createAccessControl } from "better-auth/plugins/access";

import {
  defaultStatements,
  adminAc,
} from "better-auth/plugins/admin/access";

export const statement = {
  ...defaultStatements,

  doctorProfile: ["read", "create", "update", "verify", "suspend"],
  clinic: ["read", "create", "update", "delete"],
  department: ["read", "create", "update", "delete"],
  appointment: ["read", "create", "update", "cancel", "manage"],
  payment: ["read", "create", "refund"],
  prescription: ["read", "create", "update"],
  review: ["read", "create", "moderate"],
  analytics: ["read"],
} as const;

export const ac = createAccessControl(statement);

export const admin = ac.newRole({
  ...adminAc.statements,
  doctorProfile: ["read", "create", "update", "verify", "suspend"],
  clinic: ["read", "create", "update", "delete"],
  department: ["read", "create", "update", "delete"],
  appointment: ["read", "create", "update", "cancel", "manage"],
  payment: ["read", "create", "refund"],
  prescription: ["read", "create", "update"],
  review: ["read", "create", "moderate"],
  analytics: ["read"],
});

export const patient = ac.newRole({
  doctorProfile: ["read"],
  clinic: ["read"],
  department: ["read"],
  appointment: ["read", "create", "cancel"],
  payment: ["read", "create"],
  prescription: ["read"],
  review: ["read", "create"],
});

export const operator = ac.newRole({
  doctorProfile: ["read", "update"],
  clinic: ["read"],
  department: ["read"],
  appointment: ["read", "update"],
  payment: ["read"],
  prescription: ["read", "create", "update"],
  review: ["read"],
  analytics: ["read"],
});
