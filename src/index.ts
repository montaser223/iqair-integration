import "reflect-metadata";
import { InversifyExpressServer } from "inversify-express-utils";
import { container } from "./inversify.config";
import * as bodyParser from "body-parser";
import "./controllers/AirQualityController";
import { IDatabase } from "./types/IDatabase";
import { TYPES } from "./types/types";
import { AirQualityCron } from "./cron/AirQualityCron";
import { jsonResponseInterceptor } from "./middlewares/jsonResponseInterceptorMiddleware";
import { errorHandler } from "./middlewares/errorHandler";
import { ILogger } from "./types/ILogger";
import { config } from "./config";
import { AppError } from "./utils/appError";
import { ERROR_CODES } from "./utils/consts";
import { setupSwagger } from "./utils/swagger";


const server = new InversifyExpressServer(container, null, {rootPath: "/api/v1"});
const database = container.get<IDatabase>(TYPES.IDatabase);
const cron = container.get<AirQualityCron>(TYPES.AirQualityCron);
const logger = container.get<ILogger>(TYPES.ILogger);

server.setConfig((app) => {
  app.use(jsonResponseInterceptor)
  app.use(bodyParser.urlencoded({ extended: true }));
  app.use(bodyParser.json());
  setupSwagger(app);
});

server.setErrorConfig(app=>{
  app.use("**", ()=> {
    logger.error("path not found")
    throw new AppError(ERROR_CODES.NOT_FOUND)
  })
  app.use(errorHandler)
})

const app = server.build();

database.connect().then(()=>{
  app.listen(config.port, () => {
    logger.info("Server started on port 3000");
  });
  cron.start();
}).catch(error=>{
  error(`Failed to start server due to database error, error message: [${error?.message}]`);
  process.exit(1);
});

process.on('uncaughtException', (error: Error) => {
    logger.error(`Uncaught Exception: ${error.message}`);
    process.exit(1);
});

process.on('unhandledRejection', (reason: any, promise: Promise<any>) => {
    logger.error('Unhandled Rejection at:' + promise + 'reason:' + reason);
    process.exit(1);
});
