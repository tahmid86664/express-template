import dotenv from "dotenv";

dotenv.config();

export const config = {
  port: parseInt(process.env.PORT || "5000", 10),
  nodeEnv: process.env.NODE_ENV || "development",
  appName: process.env.APP_NAME || "Express Starter",
  mongodb: {
    uri: process.env.MONGODB_URI || "mongodb://localhost:27017/your_database",
  },
};

export const validateConfig = (): void => {
  const required = ["MONGODB_URI"];

  const missing = required.filter((key) => !process.env[key]);

  if (missing.length > 0) {
    throw new Error(
      `Missing required environment variables: ${missing.join(", ")}\n` +
        "Please check your .env file and ensure all required variables are set.",
    );
  }
};
