import { App } from "./app";
import { validateConfig } from "@config/config";
import logger from "@utils/logger.util";

async function bootstrap() {
  try {
    validateConfig();
    const app = new App();
    logger.info("🚀 Starting application...");
    await app.connectDatabase();
    app.listen();
  } catch (error) {
    const err = error as Error;
    logger.error(`❌ Failed to start application: ${err.message}`);
    process.exit(1);
  }
}

bootstrap();
