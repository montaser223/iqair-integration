import { injectable, inject } from 'inversify';
import cron from 'node-cron';
import { IAirQualityService } from '../types/IAirQualityService';
import { IRepository } from '../types/IRepository';
import { IAirQuality } from '../models/AirQuality';
import { TYPES } from '../types/types';
import { ILogger } from '../types/ILogger';
import { config } from '../config';

@injectable()
export class AirQualityCron {
  constructor(
    @inject(TYPES.IAirQualityService) private airQualityService: IAirQualityService,
    @inject(TYPES.IRepository) private airQualityRepository: IRepository<IAirQuality>,
    @inject(TYPES.ILogger) private logger: ILogger
  ) {}

  public start(): void {
    // Run every minute
    cron.schedule(config.cron.schedule, async () => {
      this.logger.info('Fetching air quality for Paris');
      try {
        const {data: {data}, fromCache} = await this.airQualityService.getAirQuality(+config.cron.lat, +config.cron.long);
        if(fromCache){
          this.logger.info("air quality got from cache");
          return
        }
        await this.airQualityRepository.create({
          city: data?.city,
          pollution: data?.current?.pollution,
          weather: data?.current?.weather 
        } as IAirQuality);
        this.logger.info('Successfully stored air quality for Paris');
      } catch (error:any) {
        this.logger.error(`Error fetching or storing air quality for Paris: ${error.message} ` + JSON.stringify(error));
      }
    });
  }
}
