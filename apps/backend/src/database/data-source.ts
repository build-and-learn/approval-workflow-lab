import dotenv from "dotenv";
import "reflect-metadata";

import { DataSource } from "typeorm";
import { getDatabaseConfig } from "../config/database.config.js";

dotenv.config();

export const AppDataSource = new DataSource(getDatabaseConfig());
