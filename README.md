<div align="center">

# ⚡ Nexlance

### One workspace for freelancers, clients, and agencies.

Discovery · Proposals · Contracts & Milestones · Real-time Messaging · Video Meetings · Stripe Payments & Payouts · Admin Operations

<br />

<a href="#-tech-stack">
  <img src="https://skillicons.dev/icons?i=nextjs,react,ts,nodejs,express,postgres,redis,docker,tailwind&perline=9" alt="Nexlance technology stack: Next.js, React, TypeScript, Node.js, Express, PostgreSQL, Redis, Docker, and Tailwind CSS" />
</a>

<br />

[**Overview**](#-overview) ·
[**Features**](#-key-features) ·
[**Tech Stack**](#-tech-stack) ·
[**Architecture**](#-architecture) ·
[**Getting Started**](#-getting-started) ·
[**API**](#-api-documentation) ·
[**Deployment**](#-deployment)

</div>

<br />

---

## 🌐 Overview

Nexlance is a full-stack marketplace platform built as **five Next.js applications** backed by a **TypeScript/Express API**. It supports the complete lifecycle of a marketplace engagement:

> 💼 **Clients** create and fund work → 🎯 **Freelancers & agencies** discover jobs and submit proposals → 🤝 **Both sides** collaborate through contracts, messaging, and meetings → 💸 **The platform** records earnings and payouts.

Each browser application is independently runnable and talks to the shared API at `/api/v1`.

<table>
  <tr>
    <td align="center" width="20%"><b>🏠 Landing</b><br /><sub>Public marketplace & sign-up</sub></td>
    <td align="center" width="20%"><b>🧑‍💻 Freelancer</b><br /><sub>Jobs, proposals, earnings</sub></td>
    <td align="center" width="20%"><b>🏢 Client</b><br /><sub>Hiring & contract funding</sub></td>
    <td align="center" width="20%"><b>👥 Agency</b><br /><sub>Teams, work & finance</sub></td>
    <td align="center" width="20%"><b>🛡️ Admin</b><br /><sub>Operations & monitoring</sub></td>
  </tr>
</table>

---

## ✨ Key Features

<table>
<tr>
<td width="50%" valign="top">

### 🧑‍💻 Freelancers

- Create and maintain a professional profile and portfolio
- Discover jobs, save jobs, purchase **Connects**, and submit proposals
- Manage proposals, contracts, milestones, earnings, payouts, and downloadable **earnings certificates**
- Real-time messaging, notifications, and in-conversation meeting rooms
- **Stripe Identity** verification and Stripe payout settings
- Join and manage agency invitations and membership

</td>
<td width="50%" valign="top">

### 🏢 Clients

- Create and edit job posts and review proposals
- Discover freelancer and agency profiles
- Shortlist, update proposal status, schedule interviews, and create contracts from proposals
- Fund contracts and milestones through **Stripe Checkout**
- Manage company profile, identity verification, billing links, contracts, messages, and notifications

</td>
</tr>
<tr>
<td width="50%" valign="top">

### 👥 Agencies

- Create an agency profile and portfolio, browse work, and submit agency proposals
- Invite, manage, and remove team members
- Track contracts, milestones, earnings, Connects, payout settings, notifications, and live conversations
- Verify the agency owner through Stripe Identity

</td>
<td width="50%" valign="top">

### 🛡️ Administrators

- Review accounts, job posts, proposals, contracts, and transactions
- Monitor aggregate marketplace activity and recent records
- Inspect service health and Redis keys
- View a **live log stream** through the admin application

</td>
</tr>
</table>

---

## 🧰 Tech Stack

<p align="center">
  <img src="https://skillicons.dev/icons?i=nextjs,react,ts,tailwind,nodejs,express,postgres,redis,docker&perline=9" alt="Next.js, React, TypeScript, Tailwind CSS, Node.js, Express, PostgreSQL, Redis, Docker" />
</p>

| | Area | Technology | Purpose |
| :-: | --- | --- | --- |
| 🖥️ | **Frontend** | Next.js 16, React 19, TypeScript | Five App Router applications for public, role-specific, and administrative experiences |
| 🎨 | **Styling** | Tailwind CSS 4 | Application styling and responsive UI composition |
| 🔄 | **Client state** | TanStack Query, React Hook Form | Server-state fetching/caching and form handling |
| ⚙️ | **API** | Express 5, TypeScript | Shared REST API, webhooks, and Socket.IO host |
| 🗄️ | **Database** | PostgreSQL via Neon serverless driver | Persistent marketplace data |
| 🧬 | **ORM & migrations** | Drizzle ORM, Drizzle Kit | Schema definition, migrations, push/generate commands |
| 🔐 | **Authentication** | Clerk | Browser middleware and backend token verification |
| 📡 | **Real-time** | Socket.IO, Server-Sent Events, NATS | Conversation events, presence/typing, notification streaming, event consumption |
| ⚡ | **Infrastructure** | Redis 7, NATS 2.10 | Redis-backed services and NATS JetStream via Docker Compose |
| 💳 | **Payments & verification** | Stripe | Checkout, Connect payout links/transfers, Identity verification |
| 🎥 | **Meetings** | Daily | Meeting-room creation and signed webhooks |
| 🖼️ | **Media** | ImageKit | Server-side portfolio/document uploads |
| 📈 | **Observability** | OneMinute Logs | Express request/error logging |
| 📄 | **Documents** | React PDF Renderer | Freelancer earnings certificates |

---

## 🏗️ Architecture

Each frontend calls the shared API through `NEXT_PUBLIC_SERVER_URI`. Clerk protects browser routes and provides tokens to the API. The API owns business logic, persistence, payments, notifications, real-time messaging, and external-provider integrations.

```mermaid
flowchart TB
  subgraph Web[Next.js applications]
    Landing[Landing page]
    Freelancer[Freelancer dashboard]
    Client[Client dashboard]
    Agency[Agency dashboard]
    Admin[Admin dashboard]
  end

  Web --> API[Express API /api/v1]
  API --> DB[(PostgreSQL / Neon)]
  API --> Redis[(Redis)]
  API <--> NATS[NATS JetStream]
  API <--> Socket[Socket.IO]
  API <--> Clerk[Clerk]
  API <--> Stripe[Stripe]
  API <--> Daily[Daily]
  API <--> ImageKit[ImageKit]
  API --> Logs[OneMinute Logs]
```

### 📁 Project Structure

```text
.
├── apps/
│   ├── landing-page/             # Public marketplace, discovery, authentication entry points
│   ├── freelancer-dashboard/     # Freelancer workspace
│   ├── client-dashboard/         # Client workspace
│   ├── agency-dashboard/         # Agency workspace
│   └── admin-dashboard/          # Operations and system administration
├── services/
│   ├── src/
│   │   ├── config/               # Environment, Redis, NATS, Stripe, Daily, logging
│   │   ├── database/             # Drizzle client and PostgreSQL schema
│   │   ├── events/               # NATS notification publisher and consumer
│   │   ├── middleware/           # Authentication, errors, Connects, routing middleware
│   │   ├── modules/              # Domain controllers, routes, and services
│   │   └── routes/               # API route composition
│   ├── drizzle/                  # Generated Drizzle migrations
│   ├── docker-compose.yml        # Local Redis and NATS services
│   └── drizzle.config.ts
└── README.md
```

---

## 🚀 Getting Started

### 📋 Prerequisites

- **Node.js** and **npm** compatible with the package dependencies
- A **PostgreSQL** database reachable through `DATABASE_URL`
- **Docker Engine** with Docker Compose for local Redis and NATS
- Development accounts/credentials for **Clerk, Stripe, Daily, ImageKit, and OneMinute Logs** when exercising their integrations

### 1️⃣ Install dependencies

This repository does not define a root workspace script, so install in the API and each application separately.

```bash
cd services
npm install
```

```bash
cd ../apps/landing-page
npm install
```

> Repeat `npm install` in `apps/freelancer-dashboard`, `apps/client-dashboard`, `apps/agency-dashboard`, and `apps/admin-dashboard`.

### 2️⃣ Configure environment

Copy each tracked template to its local environment file:

```bash
cd services
cp .env.example .env
```

```bash
cd ../apps/landing-page
cp .env.example .env.local
```

> Repeat the frontend copy command for every dashboard. Populate the files with development credentials and URLs for your environment, and **never commit them**.

### 3️⃣ Set up the database

From `services`, configure `DATABASE_URL`, then choose the workflow that fits:

```bash
npm run db:generate
npm run db:migrate
```

For local development only:

```bash
npm run db:push
```

> [!WARNING]
> `db:push` changes the target schema directly. Use it only against a development database.

### 4️⃣ Start local infrastructure

The Compose configuration starts Redis and NATS, bound to:

| Service | Binding |
| --- | --- |
| Redis | `127.0.0.1:6379` |
| NATS (client) | `127.0.0.1:4222` |
| NATS (monitoring) | `127.0.0.1:8222` |

```bash
cd services
docker compose up -d
```

Stop it when finished:

```bash
docker compose down
```

### 5️⃣ Run the apps

Start the API from `services`:

```bash
npm run dev
```

Start each frontend from its own directory, passing the port explicitly:

```bash
npm run dev -- --port <port>
```

### 🗺️ Applications & Local Ports

The ports below are the repository's documented local-development convention. The `dev` scripts do not hard-code ports, so pass the flag shown and keep cross-application environment URLs consistent with it.

| Location | Purpose | Command | Local URL |
| --- | --- | --- | --- |
| 🏠 `apps/landing-page` | Public landing site, discovery, sign-up, legal pages | `npm run dev -- --port 3000` | http://localhost:3000 |
| 🧑‍💻 `apps/freelancer-dashboard` | Jobs, proposals, contracts, finance, messaging, profile | `npm run dev -- --port 3001` | http://localhost:3000/freelancer (direct app: http://localhost:3001/freelancer) |
| 🏢 `apps/client-dashboard` | Job posting, hiring, contracts, finance, messaging, profile | `npm run dev -- --port 3002` | http://localhost:3000/client (direct app: http://localhost:3002/client) |
| 👥 `apps/agency-dashboard` | Work, proposals, contracts, team, finance, messaging | `npm run dev -- --port 3003` | http://localhost:3000/agency (direct app: http://localhost:3003/agency) |
| 🛡️ `apps/admin-dashboard` | Operations, system health, Redis inspection, logs | `npm run dev -- --port 3004` | http://localhost:3000/admin (direct app: http://localhost:3004/admin) |
| ⚙️ `services` | REST API, Socket.IO, webhooks, notification consumer, payout scheduler | `npm run dev` | http://localhost:4000 |

---

## 🔑 Environment Variables

> [!IMPORTANT]
> Use placeholder values in local environment files. Never place real credentials, webhook signing secrets, passwords, or session secrets in source control.

<details>
<summary><b>⚙️ Backend — <code>services/.env</code></b></summary>

<br />

| Variable | Purpose | Example placeholder |
| --- | --- | --- |
| `PORT` | Express API port | `4000` |
| `DATABASE_URL` | PostgreSQL connection string | `postgresql://<user>:<password>@<host>/<database>?sslmode=require` |
| `REDIS_HOST`, `REDIS_PORT`, `REDIS_PASSWORD`, `REDIS_DB` | Redis connection | `localhost`, `6379`, `<redis-password>`, `0` |
| `NATS_URL` | NATS connection URL | Local: `nats://localhost:4222`; Render/Synadia Cloud: `tls://connect.ngs.global` |
| `NATS_CREDS_BASE64` | Base64-encoded Synadia NATS user credentials document; required when `NODE_ENV=production` | `<base64-encoded-synadia-nats-user-creds-file>` |
| `NATS_STREAM_MAX_BYTES` | Maximum retained bytes for the `NOTIFICATIONS` JetStream stream; must be a positive integer | `50000000` |
| `CLERK_SECRET_KEY` | Clerk backend credential | `<clerk-secret-key>` |
| `IMAGEKIT_PRIVATE_KEY` | ImageKit server credential | `<imagekit-private-key>` |
| `STRIPE_SECRET_KEY` | Stripe server credential | `<stripe-secret-key>` |
| `STRIPE_WEBHOOK_SECRET` | Stripe payment webhook signature secret | `<stripe-webhook-secret>` |
| `STRIPE_CONNECTS_WEBHOOK_SECRET` | Stripe Connect webhook signature secret | `<stripe-connect-webhook-secret>` |
| `STRIPE_IDENTITY_WEBHOOK_SECRET` | Stripe Identity webhook signature secret | `<stripe-identity-webhook-secret>` |
| `DAILY_API_KEY`, `DAILY_WEBHOOK_SECRET` | Daily API and webhook credentials | `<daily-api-key>`, `<daily-webhook-secret>` |
| `ONE_MINUTE_LOGS_API_KEY` | OneMinute Logs credential (**required during API startup**) | `<oneminute-logs-api-key>` |
| `ADMIN_DASHBOARD_PASSWORD`, `ADMIN_SESSION_SECRET` | Admin authentication/session configuration | `<admin-password>`, `<long-random-session-secret>` |
| `FREELANCER_DASHBOARD`, `CLIENT_DASHBOARD`, `AGENCY_DASHBOARD` | API redirects to the browser apps | `http://localhost:3000/freelancer`, `http://localhost:3000/client`, `http://localhost:3000/agency` |

</details>

<details>
<summary><b>🖥️ Frontends — <code>apps/*/.env.local</code></b></summary>

<br />

| Variable | Purpose | Example placeholder |
| --- | --- | --- |
| `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` | Clerk browser key | `<clerk-publishable-key>` |
| `CLERK_SECRET_KEY` | Clerk server-side key for Next.js route handlers | `<clerk-secret-key>` |
| `NEXT_PUBLIC_SERVER_URI` | API base URL | `http://localhost:4000/api/v1` |
| `NEXT_PUBLIC_LANDING_PAGE` | Landing-page URL used by dashboard redirects | `http://localhost:3000` |
| `NEXT_PUBLIC_FREELANCER_DASHBOARD` | Freelancer workspace URL | `http://localhost:3000/freelancer` |
| `NEXT_PUBLIC_CLIENT_DASHBOARD` | Client workspace URL | `http://localhost:3000/client` |
| `NEXT_PUBLIC_AGENCY_DASHBOARD` | Agency workspace URL | `http://localhost:3000/agency` |
| `ADMIN_SESSION_SECRET` | Admin-session secret used by the admin app | `<long-random-session-secret>` |

</details>

> [!NOTE]
> **Configuration note:** Review the current templates before use. The backend runtime reads `STRIPE_CONNECTS_WEBHOOK_SECRET`, while the committed backend template currently names a contract webhook variable. Some dashboard cross-link template values also need to be aligned with your chosen port mapping.

---

## 🔄 Workflows

<details open>
<summary><b>🤝 Marketplace & hiring</b></summary>

<br />

1. A client creates a job post and receives proposals from freelancers or agencies.
2. The client reviews, shortlists, interviews, and updates proposal status.
3. The client creates a contract from a proposal and funds it through Stripe Checkout.
4. Talent completes contract milestones, submits work, and participates in the completion/review flow.

</details>

<details open>
<summary><b>💬 Collaboration</b></summary>

<br />

- Participants exchange messages and attachments through REST endpoints and Socket.IO events.
- Dashboards expose read receipts, typing/presence events, unread counts, and Server-Sent Event notification streams.
- Participants can create Daily-backed meetings; the API accepts Daily meeting webhooks.

</details>

<details open>
<summary><b>💸 Financial operations</b></summary>

<br />

- Freelancers and agencies purchase Connects through Stripe Checkout.
- Clients fund contracts and milestones through Stripe Checkout.
- Eligible freelancers and agencies can create Stripe Connect management links.
- The API schedules an hourly payout task and records earning and payout history.

</details>

<details open>
<summary><b>🛡️ Trust & administration</b></summary>

<br />

- Stripe Identity sessions and webhooks record verified identity status.
- The administrator workspace provides records, transactions, health inspection, Redis key inspection, and log streaming.

</details>

---

## 📡 API Documentation

Base path: **`/api/v1`**

| Route group | Responsibility |
| --- | --- |
| `/auth` | Account sign-up and authenticated status |
| `/client`, `/freelancer`, `/agency` | Role-specific profiles, dashboards, discovery, finance, and team capabilities |
| `/jobs`, `/proposals`, `/contracts` | Marketplace work, applications, contracts, milestones, and checkout workflows |
| `/connects` | Connects balances, history, and checkout |
| `/conversations`, `/notifications`, `/meetings` | Messaging, notification delivery/streams, and meetings |
| `/identity` | Stripe Identity session and webhook handling |
| `/admin` | Administrative authentication, reporting, systems, and logs |

**Health check:** `GET /api/v1/health` · **API root:** `GET /`

> [!NOTE]
> No OpenAPI/Swagger endpoint is implemented in this repository. Consult the route and controller files in `services/src/modules` when integrating with a specific endpoint.

---

## 🧪 Testing & Quality

No `test` script is currently defined in the package manifests.

| Task | Where | Command |
| --- | --- | --- |
| Lint | Each app directory | `npm run lint` |
| Type check | `services` | `npm run typecheck` |
| Build | Each app or `services` | `npm run build` |

---

## 📦 Deployment

### Clerk and Vercel Multi-Zones

The production deployment uses one browser origin with separate Vercel projects: `https://nexlance.vercel.app/`, `/client`, `/freelancer`, `/agency`, and `/admin`. Deploy the four dashboard projects first with their base paths, then deploy the landing project with `CLIENT_URL`, `FREELANCER_URL`, `AGENCY_URL`, and `ADMIN_URL` pointing to the corresponding dashboard deployment origins. The landing project rewrites those paths to the dashboard projects while the browser stays on the shared hostname.

This free-plan setup does not use Clerk satellite configuration. Keep `NEXT_PUBLIC_CLERK_IS_SATELLITE` and `NEXT_PUBLIC_CLERK_DOMAIN` unset, and do not configure satellite sign-in/sign-up URLs. Set `NEXT_PUBLIC_CLERK_PROXY_URL=/__clerk` in all five Vercel projects (landing, client, freelancer, agency, and admin); the landing project owns the `/__clerk` Frontend API proxy while the dashboard projects reference that same root path. Use the same production `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` and server-only `CLERK_SECRET_KEY` in the Clerk-enabled apps. The admin application keeps its independent administrator session authentication; the proxy variable is retained there for consistent project configuration.

The repository includes Docker Compose **only for Redis and NATS**. It does not include frontend/service Dockerfiles, Kubernetes manifests, CI workflows, or provider-specific deployment configuration.

For production:

1. Build each application and the API with their existing `npm run build` scripts.
2. Run their `start` scripts in the appropriate directories.
3. Provide production environment variables through your deployment platform.
4. Host PostgreSQL, Redis, and NATS as reachable services.
5. Configure Clerk, Stripe, Daily, ImageKit, and OneMinute Logs for the deployed origins and webhook URLs.

### Render with Synadia Cloud NATS

For a Render production service, set `NODE_ENV=production`, `NATS_URL=tls://connect.ngs.global`, `NATS_CREDS_BASE64` to the Base64 encoding of the **contents** of a Synadia NATS user `.creds` file, and `NATS_STREAM_MAX_BYTES=50000000`. Add secrets through Render's secret environment-variable settings; do not add the `.creds` file or its Base64 value to the repository.

In production, the API rejects a missing or malformed NATS URL or credentials value during startup. Local Docker Compose remains the default when `NODE_ENV` is not `production`, using `nats://localhost:4222` without credentials.

---

## 🗓️ Roadmap

Documentation and engineering follow-ups (not claims about current functionality):

- [ ] Add a root workspace command to coordinate install, lint, build, and local startup
- [ ] Add automated tests and continuous-integration checks
- [ ] Add an OpenAPI specification or generated API reference
- [ ] Reconcile and validate environment templates against runtime variable names and local port conventions
- [ ] Add production deployment manifests and runbooks

---

## 📜 License & Attribution

No standalone `LICENSE`, `COPYING`, or `NOTICE` file is currently tracked in this repository. The service package metadata attributes the API package to OneMinute Stack, and the codebase includes integrations and provider SDKs with their own licenses and terms.

Nexlance is a customization of an existing codebase; this README does not claim the project was developed entirely from scratch. Before redistributing or publishing it, confirm the applicable upstream license, provider terms, and your rights to use all code and assets, then add the appropriate license and attribution notices.

<br />

<div align="center">

**Built with Next.js, Express, and a lot of coffee ☕**

<sub>Nexlance · Freelancers · Clients · Agencies</sub>

</div>
