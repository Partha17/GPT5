export type ProductId = string;

export interface LocalizedString {
  locale: string;
  value: string;
}

export interface Money {
  currencyCode: string; // ISO 4217
  amountMinor: number; // store in minor units for precision
}

export interface ProductVariant {
  id: string;
  sku: string;
  attributes: Record<string, string>; // e.g., { size: "M", color: "Red" }
  prices: Array<{ tenantId?: string; money: Money }>; // global price or tenant override
  createdAt: Date;
  updatedAt: Date;
}

export interface Product {
  id: ProductId;
  handle: string; // unique per catalog
  titles: LocalizedString[]; // localized titles
  descriptions: LocalizedString[];
  categories: string[]; // simplified
  variants: ProductVariant[];
  createdAt: Date;
  updatedAt: Date;
}

export function getLocalized(
  localized: LocalizedString[],
  preferredLocales: string[],
  fallbackLocale: string
): string {
  for (const locale of preferredLocales) {
    const hit = localized.find((l) => l.locale === locale);
    if (hit) return hit.value;
  }
  const fb = localized.find((l) => l.locale === fallbackLocale);
  return fb ? fb.value : localized[0]?.value ?? "";
}

