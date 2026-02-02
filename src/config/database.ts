import mongoose from "mongoose";
import { config } from "./config";
import logger from "@utils/logger.util";

/**
 * MongoDB Database Connection
 * Handles connection and disconnection with proper error handling
 */
export class Database {
  /**
   * Connect to MongoDB
   */
  static async connect(): Promise<void> {
    try {
      logger.info("🔄 Connecting to MongoDB...");

      const options: mongoose.ConnectOptions = {};

      await mongoose.connect(config.mongodb.uri, options);

      logger.info("✅ MongoDB connected successfully!");
      logger.info(`📦 Database: ${mongoose.connection.name}`);
      logger.info(
        `🌐 Host: ${mongoose.connection.host}:${mongoose.connection.port}`,
      );

      mongoose.connection.on("error", (error) => {
        logger.error(`❌ MongoDB connection error: ${error.message}`);
      });

      mongoose.connection.on("disconnected", () => {
        logger.warn("⚠️  MongoDB disconnected");
      });

      process.on("SIGINT", async () => {
        await this.disconnect();
        process.exit(0);
      });
    } catch (error) {
      const err = error as Error;
      logger.error(`❌ MongoDB connection failed: ${err.message}`);
      process.exit(1);
    }
  }

  /**
   * Disconnect from MongoDB
   */
  static async disconnect(): Promise<void> {
    try {
      await mongoose.disconnect();
      logger.info("MongoDB disconnected gracefully");
    } catch (error) {
      const err = error as Error;
      logger.error(`Error disconnecting from MongoDB: ${err.message}`);
    }
  }

  /**
   * Get connection status
   */
  static getConnectionStatus(): string {
    const states: { [key: number]: string } = {
      0: "disconnected",
      1: "connected",
      2: "connecting",
      3: "disconnecting",
    };
    return states[mongoose.connection.readyState] || "unknown";
  }
}
