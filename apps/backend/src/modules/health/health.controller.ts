import {
  Controller,
  Get,
  Route,
  Tags
} from "tsoa";

import { AppDataSource } from "../../database/data-source.js";

interface HealthResponse {
  status: string;
  service: string;
  timestamp: string;
}

interface DatabaseHealthResponse {
  status: string;
  database: string;
}

@Route("health")
@Tags("Health")
export class HealthController extends Controller {

  @Get()
  public async getHealth(): Promise<HealthResponse> {
    return {
      status: "ok",
      service: "approval-workflow-api",
      timestamp: new Date().toISOString()
    };
  }

  @Get("database")
  public async getDatabaseHealth(): Promise<DatabaseHealthResponse> {
    if (!AppDataSource.isInitialized) {
      this.setStatus(503);

      return {
        status: "disconnected",
        database: AppDataSource.options.type
      };
    }

    try {
      await AppDataSource.query("SELECT 1");

      return {
        status: "connected",
        database: AppDataSource.options.type
      };
    } catch {
      this.setStatus(503);

      return {
        status: "disconnected",
        database: AppDataSource.options.type
      };
    }
  }
}