import "dotenv/config";
import "reflect-metadata";

import { app } from "./app.js";
import { AppDataSource } from "./database/data-source.js";

const PORT = Number(process.env.PORT ?? 3000);

async function bootstrap(): Promise<void> {
  try {
    await AppDataSource.initialize();

    console.log(
      `Database connected: ${AppDataSource.options.type}`
    );

    app.listen(PORT, () => {
      console.log(
        `API running at http://localhost:${PORT}`
      );

      console.log(
        `Swagger UI: http://localhost:${PORT}/api/docs`
      )
    });
  } catch (error) {
    console.error("Application startup failed:", error);
    process.exitCode = 1;
  }
}

void bootstrap();