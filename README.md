### GPT5 Commerce Monorepo

Multi-tenant, multi-language commerce scaffold inspired by Shopify (Org->Tenant) and designed to scale like Amazon.

### Concepts
- **Org**: Top-level organization (e.g., `Amazon`).
- **Tenant**: Business + Country (e.g., `amazon-in`, `amazon-us`).
- **Global Catalog**: Shared products with per-tenant overrides.
- **Global Users**: Single user identity with memberships per tenant.

### Structure
- `packages/core`: Domain models and services (tenant resolution, in-memory stores).
- `apps/api`: Fastify API exposing tenants, products, users.
- `apps/web`: Next.js app.

### Requirements
- Node.js 20.x recommended. Use `nvm` or Homebrew on macOS.

Install Node with nvm:
```bash
brew install nvm # if not installed
mkdir -p ~/.nvm
echo 'export NVM_DIR="$HOME/.nvm"' >> ~/.zshrc
echo 'source $(brew --prefix nvm)/nvm.sh' >> ~/.zshrc
source ~/.zshrc
nvm install 20
nvm use 20
```

Or with Homebrew:
```bash
brew install node@20
echo 'export PATH="$(brew --prefix node@20)/bin:$PATH"' >> ~/.zshrc
source ~/.zshrc
```

### Install & Build
```bash
npm install
npm run build
```

### Develop
- API (port 4000):
```bash
npm run dev -w @gpt5/api
```
- Web (Next.js):
```bash
npm run dev -w @gpt5/web
```

### API Usage
- Health: `GET http://localhost:4000/health`
- Tenants: `GET http://localhost:4000/tenants`
- Products (by tenant):
  - `GET http://localhost:4000/products?tenant=amazon-in`
  - Or set header `x-tenant-slug: amazon-in`
  - Optional `Accept-Language: hi,en` for localization

### Next Steps
- Replace in-memory stores with database (e.g., Postgres + Prisma), add auth (global) and multitenant isolation.
- Add pricing services, inventory, orders, and background jobs.

