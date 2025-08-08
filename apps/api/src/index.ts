import Fastify from "fastify";
import { ZodTypeProvider } from "fastify-type-provider-zod";
import { z } from "zod";
import { stores, getLocalized } from "@gpt5/core";
import { resolveTenantFromHost, resolveTenantBySlug } from "@gpt5/core";
import cors from "@fastify/cors";

const server = Fastify({ logger: true }).withTypeProvider<ZodTypeProvider>();

async function bootstrap() {
  await server.register(cors, { origin: true });

  server.addHook("preHandler", async (req, reply) => {
    const acceptLang = req.headers["accept-language"] as string | undefined;
    const host = (req.headers["x-tenant-host"] as string | undefined) || (req.headers.host as string | undefined) || "";
    const slugHeader = req.headers["x-tenant-slug"] as string | undefined;
    const slugQuery = (req.query as any)?.tenant as string | undefined;

    let ctx = host ? resolveTenantFromHost(String(host), acceptLang) : null;
    if (!ctx && (slugHeader || slugQuery)) {
      ctx = resolveTenantBySlug(String(slugHeader || slugQuery), acceptLang);
    }
    if (!ctx) {
      reply.code(400).send({ error: "Unknown tenant host" });
      return;
    }
    (req as any).tenantContext = ctx;
  });

  server.get("/health", async () => ({ ok: true }));

  server.get("/tenants", async () => {
    return Array.from(stores.tenants.values()).map((t) => ({ id: t.id, slug: t.slug }));
  });

  server.get("/products", async (req) => {
    const { tenant, preferredLocales } = (req as any).tenantContext as ReturnType<typeof resolveTenantFromHost> extends infer T
      ? T extends null
        ? never
        : T
      : never;
    const products = Array.from(stores.products.values()).map((p) => {
      const title = getLocalized(p.titles, preferredLocales, tenant.defaultLocale);
      const description = getLocalized(p.descriptions, preferredLocales, tenant.defaultLocale);
      return {
        id: p.id,
        handle: p.handle,
        title,
        description,
        variants: p.variants.map((v) => {
          const priceOverride = v.prices.find((pr) => pr.tenantId === tenant.id) || v.prices.find((pr) => !pr.tenantId);
          return {
            id: v.id,
            sku: v.sku,
            attributes: v.attributes,
            price: priceOverride?.money || null
          };
        })
      };
    });
    return { items: products };
  });

  server.get("/users/:id", {
    schema: {
      params: z.object({ id: z.string() })
    } as any
  }, async (req, reply) => {
    const id = (req.params as any).id as string;
    const user = stores.users.get(id);
    if (!user) return reply.code(404).send({ error: "User not found" });
    return user;
  });

  const port = Number(process.env.PORT || 4000);
  await server.listen({ port, host: "0.0.0.0" });
  server.log.info(`API ready on :${port}`);
}

bootstrap().catch((err) => {
  server.log.error(err);
  process.exit(1);
});

