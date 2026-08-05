import mongoose from "mongoose";
import winston from "winston";

export function initDB() {
  const db = process.env.MONGO_URI || "mongodb://localhost:27017/test";

  mongoose.set("strictQuery", false);

  const connectWithRetry = () => {
    mongoose
      .connect(db, {
        serverSelectionTimeoutMS: 10000,
        socketTimeoutMS: 45000,
        connectTimeoutMS: 10000,
        maxPoolSize: 10,
        retryWrites: true,
        heartbeatFrequencyMS: 10000,
      })
      .then(() => winston.info(`Connected to ${db}...`))
      .catch((error) => {
        winston.error(`MongoDB connection error: ${error.message}. Retrying in 5s...`);
        setTimeout(connectWithRetry, 5000);
      });
  };

  connectWithRetry();

  const connection = mongoose.connection;

  connection.on("error", (error) => {
    winston.error(`MongoDB connection error: ${error.message}`);
  });

  connection.on("disconnected", () => {
    winston.error("MongoDB disconnected. Attempting to reconnect...");
    setTimeout(connectWithRetry, 5000);
  });

  connection.on("reconnected", () => {
    winston.info("MongoDB reconnected.");
  });
}