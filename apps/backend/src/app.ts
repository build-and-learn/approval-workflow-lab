import express, {
  type Request,
  type Response,
  type NextFunction
} from "express";

import cors from "cors";
import helmet from "helmet";
import swaggerUi from "swagger-ui-express";
import { ValidateError } from "tsoa";

import { RegisterRoutes } from "./generated/routes.js";

import swaggerDocument from "./generated/swagger.json" with {
  type: "json"
};

export const app = express();

app.use(helmet());

app.use(cors({
  origin: "http://localhost:5173"
}));

app.use(express.json());

// Register tsoa-generated routes
RegisterRoutes(app);

// Swagger documentation
app.use(
  "/api/docs",
  swaggerUi.serve,
  swaggerUi.setup(swaggerDocument)
);

// Centralized error handling
app.use((
  error: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction
) => {
  if (error instanceof ValidateError) {
    res.status(422).json({
      message: "Validation failed",
      details: error.fields
    });
    return;
  }

  console.error(error);

  res.status(500).json({
    message: "Internal server error"
  });
});