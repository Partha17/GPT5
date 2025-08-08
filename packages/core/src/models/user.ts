export type UserId = string;

export interface User {
  id: UserId;
  email: string;
  name: string;
  createdAt: Date;
  updatedAt: Date;
  // Tenancy is associated by membership; user auth is global
  memberships: Array<{
    orgId: string;
    tenantId: string;
    roles: string[]; // e.g. ["owner", "admin", "customer"]
  }>;
}

