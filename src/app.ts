import express, { Application } from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import "express-async-errors";
import { config } from "@config/config";
import { Database } from "@config/database";
import apiRoutes from "@routers/index";
import { errorHandler, notFoundHandler } from "@middlewares/error.middleware";
import logger from "@utils/logger.util";

/**
 * Express Application Setup
 * Configures and initializes the Express server
 */
export class App {
  public app: Application;

  constructor() {
    this.app = express();
    this.initializeMiddlewares();
    this.initializeRoutes();
    this.initializeErrorHandling();
  }

  private initializeMiddlewares(): void {
    this.app.use(helmet());
    this.app.use(
      cors({
        origin: process.env.CORS_ORIGIN || "*",
        credentials: true,
      }),
    );

    this.app.use(express.json({ limit: "10mb" }));
    this.app.use(express.urlencoded({ extended: true, limit: "10mb" }));

    if (config.nodeEnv === "development") {
      this.app.use(morgan("dev"));
    } else {
      this.app.use(morgan("combined"));
    }
  }

  private initializeRoutes(): void {
    this.app.use("/api", apiRoutes);

    this.app.get("/", (_req, res) => {
      res.status(200).json({
        success: true,
        message: `${config.appName} API is running`,
        timestamp: new Date().toISOString(),
      });
    });
  }

  private initializeErrorHandling(): void {
    this.app.use(notFoundHandler);
    this.app.use(errorHandler);
  }

  public async connectDatabase(): Promise<void> {
    await Database.connect();
  }

  public listen(): void {
    this.app.listen(config.port, () => {
      logger.info("═══════════════════════════════════════════════════════");
      logger.info("✅ Server started successfully!");
      logger.info(`🚀 Server running on port ${config.port}`);
      logger.info(`📝 Environment: ${config.nodeEnv}`);
      logger.info(`🔗 API Base URL: http://localhost:${config.port}/api`);
      logger.info("═══════════════════════════════════════════════════════");
    });
  }
}
