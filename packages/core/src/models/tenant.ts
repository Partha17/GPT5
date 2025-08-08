import type { OrgId } from "./org";

export type TenantId = string;

export interface Tenant {
  id: TenantId;
  orgId: OrgId;
  name: string; // e.g., Amazon India
  slug: string; // e.g., amazon-in
  countryCode: string; // ISO country code, e.g., IN, US
  defaultLocale: string; // e.g., en, hi
  supportedLocales: string[]; // e.g., ["en", "hi"]
  currencyCode: string; // e.g., INR, USD
  createdAt: Date;
  updatedAt: Date;
}

