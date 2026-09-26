import express from "express";
import { serverConfig } from "./config";
import logger from "./config/logger.config";
import sequelize from "./db/models/sequelize";
import { attachCorrelationIdMiddleware } from "./middlewares/correlation.middleware";
import { appErrorHandler, genericErrorHandler } from "./middlewares/error.middleware";
import v1Router from "./routers/v1/index.router";
import v2Router from "./routers/v2/index.router";
import { setupAssociations } from "./db/models/associations";
// import "./db/models/index";
const app = express();

app.use(express.json());

/**
 * Registering all the routers and their corresponding routes with out app server object.
 */

app.use(attachCorrelationIdMiddleware);
app.use("/api/v1", v1Router);
app.use("/api/v2", v2Router);

/**
 * Add the error handler middleware
 */

app.use(appErrorHandler);
app.use(genericErrorHandler);

async function bootstrap() {
  try {
    await sequelize.authenticate();
    logger.info("Database connection established.");

    // Sync schema (now works because models are imported)
    // await sequelize.sync({ alter: true });
    await sequelize.sync();
    logger.info("All tables verified and synced.");
    setupAssociations();
    app.listen(serverConfig.PORT, () => {
      logger.info(`Server is running on http://localhost:${serverConfig.PORT}`);
      logger.info(`Press Ctrl+C to stop the server.`);
    });
  } catch (error) {
    logger.error("Failed to start application:", error);
    process.exit(1);
  }
}

bootstrap();
