import "dotenv/config";
import express from "express";
import cors from "cors";
import { withOneMinuteLogs } from "@oneminutelogs/express";
import { ApiResponse } from "./types/common.types.js";
import { API_PREFIX } from "./config/constants.js";
import { apiRouter } from "./routes/index.js";
import { notFoundHandler } from "./middleware/not-found.middleware.js";
import { errorHandler } from "./middleware/error.middleware.js";

export const app = express();

const apiKey = process.env.ONE_MINUTE_LOGS_API_KEY;

if (!apiKey) {
  throw new Error("ONE_MINUTE_LOGS_API_KEY is missing from the environment.");
}

app.disable("x-powered-by");
app.use(
  `${API_PREFIX}/connects/webhook`,
  express.raw({ type: "application/json" }),
);
app.use(
  `${API_PREFIX}/contracts/webhook`,
  express.raw({ type: "application/json" }),
);
app.use(
  `${API_PREFIX}/identity/webhook`,
  express.raw({ type: "application/json" }),
);
app.use(
  `${API_PREFIX}/meetings/webhook`,
  express.raw({ type: "application/json" }),
);
app.use(
  withOneMinuteLogs(
    {
      apiKey,
      projectName: "Nexlance",
      environment: process.env.NODE_ENV ?? "development",
    },
    { autoLogRequests: false },
  ),
);

app.use(express.json({ limit: "20mb" }));
const allowedOrigins = new Set([
  "https://nexlance.vercel.app",
  "https://nexlance-nine.vercel.app",
  "http://localhost:3000",
  "http://localhost:3001",
  "http://localhost:3002",
  "http://localhost:3003",
  "http://localhost:3004",
]);

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.has(origin)) {
        callback(null, true);
        return;
      }

      callback(new Error("Origin is not allowed by the API CORS policy."));
    },
    credentials: true,
  }),
);
app.use(express.urlencoded({ extended: true }));

app.get("/", (_request, response) => {
  const body: ApiResponse<never> = {
    success: true,
    message: "Nexlance API is running.",
  };

  response.status(200).json(body);
});

app.use(API_PREFIX, apiRouter);
app.use(notFoundHandler);
app.use(errorHandler);
