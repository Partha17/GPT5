import type { Tenant } from "../models/tenant";
import { stores } from "./inMemoryStores";

export interface TenantContext {
  tenant: Tenant;
  preferredLocales: string[];
}

export function resolveTenantFromHost(
  host: string,
  acceptLanguageHeader?: string
): TenantContext | null {
  // Simple host mapping: {slug}.commerce.local or {slug}.example.com
  const slug = host.split(":")[0].split(".")[0];
  const tenant = Array.from(stores.tenants.values()).find((t) => t.slug === slug);
  if (!tenant) return null;

  const parsed = parseAcceptLanguage(acceptLanguageHeader);
  const preferredLocales = orderPreferredLocales(parsed, tenant);
  return { tenant, preferredLocales };
}

export function resolveTenantBySlug(
  slug: string,
  acceptLanguageHeader?: string
): TenantContext | null {
  const tenant = Array.from(stores.tenants.values()).find((t) => t.slug === slug);
  if (!tenant) return null;
  const parsed = parseAcceptLanguage(acceptLanguageHeader);
  const preferredLocales = orderPreferredLocales(parsed, tenant);
  return { tenant, preferredLocales };
}

function parseAcceptLanguage(header?: string): string[] {
  if (!header) return [];
  return header
    .split(",")
    .map((part) => part.trim().split(";")[0])
    .filter(Boolean);
}

function orderPreferredLocales(locales: string[], tenant: Tenant): string[] {
  const unique = Array.from(new Set([...(locales || []), tenant.defaultLocale]));
  return unique.filter((l) => tenant.supportedLocales.includes(l));
}

