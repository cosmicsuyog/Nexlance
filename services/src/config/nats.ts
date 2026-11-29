import { Buffer } from "node:buffer";
import {
  connect,
  credsAuthenticator,
  type NatsConnection,
} from "nats";
import { env } from "./env.js";

let connection: NatsConnection | undefined;

const decodeNatsCredentials = (value: string): Uint8Array => {
  const normalized = value.replace(/\s/g, "");

  if (
    !normalized ||
    normalized.length % 4 !== 0 ||
    !/^[A-Za-z0-9+/]*={0,2}$/.test(normalized)
  ) {
    throw new Error(
      "NATS configuration error: NATS_CREDS_BASE64 must be valid Base64 credentials.",
    );
  }

  const credentials = Buffer.from(normalized, "base64");
  const source = credentials.toString("utf8");

  if (
    !source.includes("BEGIN NATS USER JWT") ||
    !source.includes("BEGIN USER NKEY SEED")
  ) {
    throw new Error(
      "NATS configuration error: NATS_CREDS_BASE64 does not contain a valid NATS user credentials document.",
    );
  }

  return credentials;
};

export const getNats = async () => {
  if (connection) {
    return connection;
  }

  const credentials = env.natsCredsBase64
    ? decodeNatsCredentials(env.natsCredsBase64)
    : undefined;

  try {
    connection = await connect({
      servers: env.natsUrl,
      ...(credentials ? { authenticator: credsAuthenticator(credentials) } : {}),
    });

    return connection;
  } catch {
    throw new Error(
      "NATS connection failed. Verify NATS_URL and NATS_CREDS_BASE64.",
    );
  }
};

export const disconnectNats = async () => {
  await connection?.drain();
  connection = undefined;
};
