const TYPES = {
  ILogger: Symbol.for("ILogger"),
  IAirQualityService: Symbol.for("IAirQualityService"),
  RedisClient: Symbol.for("RedisClient"),
  IDatabase: Symbol.for("IDatabase"),
  IRepository: Symbol.for("IRepository"),
  AirQualityCron: Symbol.for("AirQualityCron"),
};

export { TYPES };
