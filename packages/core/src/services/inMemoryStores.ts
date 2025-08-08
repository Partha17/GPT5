import type { Organization } from "../models/org";
import type { Tenant } from "../models/tenant";
import type { Product } from "../models/catalog";
import type { User } from "../models/user";

export interface InMemoryStores {
  orgs: Map<string, Organization>;
  tenants: Map<string, Tenant>;
  products: Map<string, Product>;
  users: Map<string, User>;
}

export const stores: InMemoryStores = {
  orgs: new Map(),
  tenants: new Map(),
  products: new Map(),
  users: new Map()
};

// Seed minimal demo data
(() => {
  const now = new Date();
  const org = { id: "org-amazon", name: "Amazon", createdAt: now, updatedAt: now };
  stores.orgs.set(org.id, org);

  const tenantIn = {
    id: "tenant-amazon-in",
    orgId: org.id,
    name: "Amazon India",
    slug: "amazon-in",
    countryCode: "IN",
    defaultLocale: "en",
    supportedLocales: ["en", "hi"],
    currencyCode: "INR",
    createdAt: now,
    updatedAt: now
  } satisfies Tenant;

  const tenantUs = {
    id: "tenant-amazon-us",
    orgId: org.id,
    name: "Amazon United States",
    slug: "amazon-us",
    countryCode: "US",
    defaultLocale: "en",
    supportedLocales: ["en", "es"],
    currencyCode: "USD",
    createdAt: now,
    updatedAt: now
  } satisfies Tenant;

  stores.tenants.set(tenantIn.id, tenantIn);
  stores.tenants.set(tenantUs.id, tenantUs);

  const product = {
    id: "prod-echo-dot",
    handle: "echo-dot",
    titles: [
      { locale: "en", value: "Echo Dot" },
      { locale: "hi", value: "इको डॉट" }
    ],
    descriptions: [
      { locale: "en", value: "Smart speaker with Alexa" },
      { locale: "hi", value: "एलेक्सा के साथ स्मार्ट स्पीकर" }
    ],
    categories: ["smart-home"],
    variants: [
      {
        id: "var-echo-dot-black",
        sku: "ECDT-BLK",
        attributes: { color: "Black" },
        prices: [
          { money: { currencyCode: "USD", amountMinor: 4999 } }, // global price
          { tenantId: tenantIn.id, money: { currencyCode: "INR", amountMinor: 399900 } }
        ],
        createdAt: now,
        updatedAt: now
      }
    ],
    createdAt: now,
    updatedAt: now
  } satisfies Product;

  stores.products.set(product.id, product);

  const user: User = {
    id: "user-1",
    email: "alice@example.com",
    name: "Alice",
    createdAt: now,
    updatedAt: now,
    memberships: [
      { orgId: org.id, tenantId: tenantIn.id, roles: ["owner"] },
      { orgId: org.id, tenantId: tenantUs.id, roles: ["admin"] }
    ]
  };

  stores.users.set(user.id, user);
})();

