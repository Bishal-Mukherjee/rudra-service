// path alias configuration
import "./alias";

import fs from "fs";
import path from "path";
import cors from "cors";
import express from "express";
import helmet from "helmet";
import morgan from "morgan";
import swaggerUi from "swagger-ui-express";
import { pool } from "@/config/db";
import { redisClient } from "@/config/redis";
import { config } from "@/config/config";
import { swaggerSpec } from "@/config/swagger";
import { rateLimiter } from "@/utils/rate-limit";
import { router as apiRoutes } from "@/routes";
import { errorHandler } from "@/middlewares/error-handler";

const packageJson = JSON.parse(
  fs.readFileSync(path.join(__dirname, "..", "package.json"), "utf8"),
) as { version: string };

const app = express();

// Fly.io terminates TLS and forwards the client address.
app.set("trust proxy", 1);

app.get("/health", (_req, res) => {
  res.status(200).json({ status: "ok" });
});

// Middlewares
app.use(cors());
app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        styleSrc: ["'self'", "'unsafe-inline'"],
      },
    },
    hsts: {
      maxAge: 31536000,
      includeSubDomains: true,
      preload: true,
    },
  }),
);
app.use(morgan("dev"));
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));
app.use(rateLimiter);

// DB Connection
pool.connect((err) => {
  if (err) {
    console.error("Error connecting to Database", err.message);
    process.exit(1);
  } else {
    console.info("🔹 Connected to database");
  }
});

// Redis Connection
redisClient
  .connect()
  .then(() => console.log("🔹 Connected to redis"))
  .catch((err: Error) => {
    console.log("Error connecting to Redis");
    console.log(err);
  });

// Routes
app.get("/", (req, res) => {
  res.json({
    message: "Server is running",
    version: packageJson.version,
  });
});

// Swagger Documentation
app.use(
  "/api-docs",
  swaggerUi.serve,
  swaggerUi.setup(swaggerSpec, {
    customCss: ".swagger-ui .topbar { display: none }",
    customSiteTitle: "RUDRA App Service API Documentation",
    customfavIcon: "/favicon.ico",
  }),
);

app.use("/api/v1", apiRoutes);

app.use((req, res) => {
  res.status(404).json({
    error: "Route not found",
    message: `${req.method} ${req.originalUrl} not found`,
  });
});

// Error Handler
app.use(errorHandler);

const port = config.port;

const server = app.listen(port, "0.0.0.0", () => {
  console.info(
    `🚀 Server started
🔸 Environment : ${process.env.NODE_ENV}
🔹 Listening on : http://0.0.0.0:${port}`,
  );
});

const shutdown = (signal: string) => {
  console.info(`Shutting down (${signal})`);
  server.close(() => {
    Promise.allSettled([pool.end(), redisClient.quit()]).finally(() => {
      process.exit(0);
    });
  });
  setTimeout(() => process.exit(1), 10000).unref();
};

process.on("SIGTERM", () => shutdown("SIGTERM"));
process.on("SIGINT", () => shutdown("SIGINT"));
