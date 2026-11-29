import "dotenv/config";

const parseRedisDatabase = (value: string | undefined): number => {
  const database = Number(value ?? 0);

  if (!Number.isInteger(database) || database < 0) {
    throw new Error("REDIS_DB must be a non-negative integer.");
  }

  return database;
};

const parsePort = (value: string | undefined): number => {
  const port = Number(value ?? 4000);

  if (!Number.isInteger(port) || port < 1 || port > 65_535) {
    throw new Error("PORT must be an integer between 1 and 65535.");
  }

  return port;
};

const parseNatsStreamMaxBytes = (value: string | undefined): number => {
  const maxBytes = Number(value ?? 50_000_000);

  if (!Number.isSafeInteger(maxBytes) || maxBytes <= 0) {
    throw new Error("NATS_STREAM_MAX_BYTES must be a positive integer.");
  }

  return maxBytes;
};

const nodeEnv = process.env.NODE_ENV || "development";
const isProduction = nodeEnv === "production";
const natsUrl = process.env.NATS_URL?.trim() ||
  (isProduction ? undefined : "nats://localhost:4222");
const natsCredsBase64 = process.env.NATS_CREDS_BASE64?.trim();

if (!natsUrl) {
  throw new Error(
    "NATS configuration error: NATS_URL must be set when NODE_ENV=production.",
  );
}

try {
  const protocol = new URL(natsUrl).protocol;

  if (protocol !== "nats:" && protocol !== "tls:") {
    throw new Error("unsupported protocol");
  }
} catch {
  throw new Error(
    "NATS configuration error: NATS_URL must be a valid nats:// or tls:// URL.",
  );
}

if (isProduction && !natsCredsBase64) {
  throw new Error(
    "NATS configuration error: NATS_CREDS_BASE64 must be set when NODE_ENV=production.",
  );
}

export const env = {
  port: parsePort(process.env.PORT),
  clerkSecretKey: process.env.CLERK_SECRET_KEY,
  nodeEnv,
  redis: {
    host: process.env.REDIS_HOST ?? "localhost",
    port: parsePort(process.env.REDIS_PORT ?? "6379"),
    password: process.env.REDIS_PASSWORD || undefined,
    database: parseRedisDatabase(process.env.REDIS_DB),
  },
  imageKitPrivateKey: process.env.IMAGEKIT_PRIVATE_KEY,
  stripeSecretKey: process.env.STRIPE_SECRET_KEY,
  stripeWebhookSecret: process.env.STRIPE_WEBHOOK_SECRET,
  stripeConnectsWebhookSecret: process.env.STRIPE_CONNECTS_WEBHOOK_SECRET,
  stripeIdentityWebhookSecret: process.env.STRIPE_IDENTITY_WEBHOOK_SECRET,
  dailyApiKey: process.env.DAILY_API_KEY,
  dailyWebhookSecret: process.env.DAILY_WEBHOOK_SECRET,
  oneMinuteLogsApiKey: process.env.ONE_MINUTE_LOGS_API_KEY,
  adminDashboardPassword: process.env.ADMIN_DASHBOARD_PASSWORD,
  adminSessionSecret: process.env.ADMIN_SESSION_SECRET,
  freelancerDashboard: process.env.FREELANCER_DASHBOARD,
  clientDashboard: process.env.CLIENT_DASHBOARD,
  agencyDashboard: process.env.AGENCY_DASHBOARD,
  natsUrl,
  natsCredsBase64,
  natsStreamMaxBytes: parseNatsStreamMaxBytes(process.env.NATS_STREAM_MAX_BYTES),
} as const;
