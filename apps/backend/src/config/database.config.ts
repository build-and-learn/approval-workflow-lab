import { fileURLToPath } from "node:url";
import type { DataSourceOptions } from "typeorm";
import { User } from "../database/entities/user.entity.js";
import { ApprovalRequest } from "../database/entities/approval-request.entity.js";

type DatabaseType = "postgres" | "mysql" | "mssql";

function getDatabaseType(): DatabaseType {
  const type = process.env.DB_TYPE ?? "postgres";

  if (
    type !== "postgres" &&
    type !== "mysql" &&
    type !== "mssql"
  ) {
    throw new Error(`Unsupported database type: ${type}`);
  }

  return type;
}


const migrationPattern = fileURLToPath(
  new URL("../database/migrations/*{.ts,.js}", import.meta.url)
);


export function getDatabaseConfig(): DataSourceOptions {
  const type = getDatabaseType();

  const common = {
    host: process.env.DB_HOST ?? "localhost",
    username: process.env.DB_USERNAME,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_DATABASE,

    synchronize: false,
    logging: process.env.DB_LOGGING === "true",

    entities: [User, ApprovalRequest],
    migrations: [migrationPattern],
  };

  switch (type) {
    case "postgres":
      return {
        ...common,
        type: "postgres",
        port: Number(process.env.DB_PORT ?? 5333)
      };

    case "mysql":
      return {
        ...common,
        type: "mysql",
        port: Number(process.env.DB_PORT ?? 3306)
      };

    case "mssql":
      return {
        ...common,
        type: "mssql",
        port: Number(process.env.DB_PORT ?? 1433),
        options: {
          encrypt: false,
          trustServerCertificate: true
        }
      };
  }
}