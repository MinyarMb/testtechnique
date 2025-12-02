# LiveCommerce (mini plateau de vente live)

Backend: `livecommerce-backend` (NestJS + Prisma + Postgres + Redis)
Frontend: `livecommerce-frontend` (NextJS) [not covered here]

## Run Local (Backend)

Prerequisites:
- Docker & Docker Compose
- Node.js (22+)
- npm

Steps:

1. Start DB and Redis containers:

```powershell
cd "D:\mini-plateforme de vente live"
docker compose up -d
```

2. Install dependencies and generate Prisma client:

```powershell
cd livecommerce-backend
npm install
npx prisma generate
```

3. Run migrations (from `livecommerce-backend`):

```powershell
npm run prisma:migrate -- --name init_roles_users
```

4. (Optional) Seed the database:

```powershell
npm run seed
```

5. Build and run the backend:

```powershell
npm run build
npm run start:prod
```

6. Test API: 
- `POST /auth/register` - register a user (body: email, password)
- `POST /auth/login` - login (returns access_token + refresh_token)
- `GET /products` - list products

### Notes & Troubleshooting
- If the Prisma CLI cannot find the schema, ensure you run commands from `livecommerce-backend` or pass `--schema prisma/schema.prisma` to the CLI.
- If Docker Postgres port `5432` is already used by your local DB, the compose file maps to `5433`. Confirm `DATABASE_URL` in `livecommerce-backend/.env` points to `localhost:5433`.
- If you get `P1000` or `P1001` Prisma DB connection errors, ensure Postgres container is running and `DATABASE_URL` is correct. Run `docker compose ps` to inspect.
- The project generates a local Prisma client; after changing `schema.prisma`, re-run `npx prisma generate`.

## Features Implemented
- Auth with JWT access and refresh tokens (Redis store for refresh tokens)
- Prisma service for DB access
- Roles (seller, buyer, super-admin) with Guards
- Products CRUD
- Orders transactionally updating stock and creating Order/OrderItems
- Live session endpoints
- WebSocket gateway for live chat and notifications
- Seed script to create demo users and products

## Next steps (optional)
- Add Swagger or Postman export for the API endpoints
- Add frontend integration with Next.js & React Query
- Add e2e/integration tests for auth and order flows
- Implement background jobs via a queue (BullMQ) for emails/invoices/payments
