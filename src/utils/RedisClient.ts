import { createClient } from "redis";
import { inject, injectable } from "inversify";
import { TYPES } from "../types/types";
import { ILogger } from "../types/ILogger";
import { config } from "../config";

@injectable()
export class RedisClient {
  private client;

  constructor(@inject(TYPES.ILogger) private logger: ILogger) {
    this.client = createClient({
      url: config.redisURL,
      database: +config.redisDB
    });
    this.client.on("error", (err) => this.logger.error("Redis Client Error" + JSON.stringify(err)));
    this.client.connect().then(_=>{
      this.logger.info("connected to redis")
    });
  }

  public async get(key: string): Promise<string | null> {
    return this.client.get(key);
  }

  public async set(key: string, value: string, expiration: number) {
    this.client.set(key, value, {
      expiration: {
        type: "EXAT",
        value: expiration
      }
    });
  }
}
