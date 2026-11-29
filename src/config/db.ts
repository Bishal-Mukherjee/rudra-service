// import fs from "fs";
// import path from "path";
import { Pool, PoolConfig } from "pg";
import { config } from "@/config/config";

// const CA_CERT_CANDIDATES = [
//   path.resolve(process.cwd(), "certs", "global-bundle.pem"),
//   "/app/certs/global-bundle.pem",
// ];

const poolConfig: PoolConfig = {
  user: config.db.user,
  database: config.db.name,
  host: config.db.host,
  port: config.db.port,
  password: config.db.password,
  max: config.db.poolMax,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 10000,
};

// if (config.db.ssl) {
//   const caCertPath = CA_CERT_CANDIDATES.find((candidate) =>
//     fs.existsSync(candidate),
//   );

//   poolConfig.ssl = caCertPath
//     ? {
//         ca: fs.readFileSync(caCertPath).toString(),
//         rejectUnauthorized: true,
//       }
//     : { rejectUnauthorized: true };
// }

export const pool = new Pool(poolConfig);
