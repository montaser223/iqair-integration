import { injectable, inject } from "inversify";
import { IAirQualityService } from "../types/IAirQualityService";
import { ILogger } from "../types/ILogger";
import { TYPES } from "../types/types";
import axios, { AxiosError } from "axios";
import { RedisClient } from "../utils/RedisClient";
import moment from "moment";
import { config } from "../config";
import { ERROR_CODES } from "../utils/consts";
import { AppError } from "../utils/appError";

@injectable()
export class AirQualityService implements IAirQualityService {
  constructor(
    @inject(TYPES.ILogger) private logger: ILogger,
    @inject(TYPES.RedisClient) private redisClient: RedisClient
  ) {}

  public async getAirQuality(
    latitude: number,
    longitude: number
  ): Promise<any> {
    try {
      this.logger.info(
        `Getting air quality for latitude: ${latitude} and longitude: ${longitude}`
      );

      const cacheKey = `air-quality:${latitude}:${longitude}`;
      const cachedData = await this.redisClient.get(cacheKey);
      let fromCache = false;

      if (cachedData) {
        fromCache = true;
        this.logger.info("Returning cached data");
        return { data: JSON.parse(cachedData), fromCache };
      }

      this.logger.info("Fetching data from IQAir API");

      const url = `${config.airqURL}?lat=${latitude}&lon=${longitude}&key=${config.airqApiKey}`;
      const { data } = await axios.get(url,
        {
          timeout: 20000
        }
      );

      const endOfHour = moment().endOf("hour").valueOf();
      const remainingSeconds = Math.ceil(endOfHour / 1000) + 2 * 59; // add 2 minutes buffer to make sure the state is updated

      await this.redisClient.set(
        cacheKey,
        JSON.stringify(data),
        remainingSeconds
      );

      return { data, fromCache };
    } catch (error: any) {
      const errorDetails = error?.response?.data;
      this.logger.error(`error fetching data, error message: [${error.message}]. error details: [${JSON.stringify(errorDetails)}]`)

      if(error instanceof AxiosError){
        const code: string  = error?.response?.data?.data?.message;
        const appError =  ERROR_CODES[code || 'INTERNAL_SERVER_ERROR'];
        throw new AppError(appError);
      }
       throw new AppError(ERROR_CODES.INTERNAL_SERVER_ERROR);
    }
  }
}
