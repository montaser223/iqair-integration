import "reflect-metadata";
import { Container } from "inversify";
import { ILogger } from "./types/ILogger";
import { Logger } from "./utils/Logger";
import { TYPES } from "./types/types";
import { AirQualityService } from "./services/AirQualityService";
import { IAirQualityService } from "./types/IAirQualityService";
import { RedisClient } from "./utils/RedisClient";
import { IDatabase } from "./types/IDatabase";
import { DatabaseClient } from "./utils/DatabaseClient";
import { IRepository } from "./types/IRepository";
import { Repository } from "./repositories/Repository";
import { AirQuality, IAirQuality } from "./models/AirQuality";
import { AirQualityCron } from "./cron/AirQualityCron";

const container = new Container();

// Logger
container.bind<ILogger>(TYPES.ILogger).to(Logger);

// Database
container.bind<IDatabase>(TYPES.IDatabase).to(DatabaseClient).inSingletonScope();

// Repositories
container.bind<IRepository<IAirQuality>>(TYPES.IRepository).toDynamicValue(() => {
  return new Repository<IAirQuality>(AirQuality);
}).inSingletonScope();

// Services
container.bind<IAirQualityService>(TYPES.IAirQualityService).to(AirQualityService);

// Redis
container.bind<RedisClient>(TYPES.RedisClient).to(RedisClient).inSingletonScope();

// Cron Jobs
container.bind<AirQualityCron>(TYPES.AirQualityCron).to(AirQualityCron).inSingletonScope();

export { container };
