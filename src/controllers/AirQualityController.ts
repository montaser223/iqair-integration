import { controller, httpGet, queryParam, response, next } from "inversify-express-utils";
import { inject } from "inversify";
import { ILogger } from "../types/ILogger";
import { TYPES } from "../types/types";
import { IAirQualityService } from "../types/IAirQualityService";
import { IRepository } from "../types/IRepository";
import { IAirQuality } from "../models/AirQuality";
import { NextFunction, Response } from "express";
import { queryValidation } from "../middlewares/validationMiddleware";
import { AirQualitySchema } from "../models/dtos/airQualityDto";

@controller("/air-quality")
export class AirQualityController {
  constructor(
    @inject(TYPES.ILogger) private logger: ILogger,
    @inject(TYPES.IAirQualityService)
    private airQualityService: IAirQualityService,
    @inject(TYPES.IRepository)
    private airQualityRepository: IRepository<IAirQuality>
  ) {}

  @httpGet("/", queryValidation(AirQualitySchema))
  public async getAirQuality(
    @queryParam("latitude") latitude: number,
    @queryParam("longitude") longitude: number,
    @response() res:Response,
    @next() next: NextFunction
  ) {
    try {
      this.logger.info(
      `Received request to get air quality for latitude: ${latitude} and longitude: ${longitude}`
    );
    const {data: { data }} =  await this.airQualityService.getAirQuality(latitude, longitude);
    res.json({...data.current});
    } catch (error) {
      next(error)
    }
  }

  @httpGet("/most-polluted/paris")
  public async getMostPolluted(_: Request, res: Response, next: NextFunction) {
    try {
      this.logger.info("Received request to get most polluted time for Paris");
      const result =  await this.airQualityRepository.findOne(
        {},
        { sort: { "pollution.aqius": -1 }, projection: {timestamp: 1, _id: 0} }
      );
      res.json(result)
    } catch (error) {
      next(error)
    }
  }
}
