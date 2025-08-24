import 'reflect-metadata';
import { AirQualityCron } from '../../src/cron/AirQualityCron';
import { IAirQualityService } from '../../src/types/IAirQualityService';
import { IRepository } from '../../src/types/IRepository';
import { IAirQuality } from '../../src/models/AirQuality';
import { ILogger } from '../../src/types/ILogger';
import cron from 'node-cron';

jest.mock('node-cron', () => ({
  schedule: jest.fn(),
}));

describe('AirQualityCron', () => {
  let airQualityCron: AirQualityCron;
  let airQualityService: jest.Mocked<IAirQualityService>;
  let airQualityRepository: jest.Mocked<IRepository<IAirQuality>>;
  let logger: jest.Mocked<ILogger>;

  beforeEach(() => {
    airQualityService = {
      getAirQuality: jest.fn(),
    };
    airQualityRepository = {
      create: jest.fn(),
      findOne: jest.fn(),
      find: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
    } as jest.Mocked<IRepository<IAirQuality>>;
    logger = {
      info: jest.fn(),
      error: jest.fn(),
      warn: jest.fn(),
      debug: jest.fn(),
    };
    airQualityCron = new AirQualityCron(airQualityService, airQualityRepository, logger);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should schedule the cron job when start is called', () => {
    airQualityCron.start();
    expect(cron.schedule).toHaveBeenCalledWith(expect.any(String), expect.any(Function));
  });

  it('should fetch and store air quality data when the cron job runs', async () => {
    const mockData = { data: { data: { city: 'Paris', current: { pollution: {}, weather: {} } } }, fromCache: false };
    airQualityService.getAirQuality.mockResolvedValue(mockData);

    airQualityCron.start();
    const scheduledFunction = (cron.schedule as jest.Mock).mock.calls[0][1];
    await scheduledFunction();

    expect(airQualityService.getAirQuality).toHaveBeenCalled();
    expect(airQualityRepository.create).toHaveBeenCalledWith({
      city: 'Paris',
      pollution: {},
      weather: {},
    });
    expect(logger.info).toHaveBeenCalledWith('Successfully stored air quality for Paris');
  });

  it('should not store data if it is from cache', async () => {
    const mockData = { data: { data: {} }, fromCache: true };
    airQualityService.getAirQuality.mockResolvedValue(mockData);

    airQualityCron.start();
    const scheduledFunction = (cron.schedule as jest.Mock).mock.calls[0][1];
    await scheduledFunction();

    expect(airQualityService.getAirQuality).toHaveBeenCalled();
    expect(airQualityRepository.create).not.toHaveBeenCalled();
    expect(logger.info).toHaveBeenCalledWith('air quality got from cache');
  });

  it('should log an error if fetching data fails', async () => {
    const errorMessage = 'API error';
    airQualityService.getAirQuality.mockRejectedValue(new Error(errorMessage));

    airQualityCron.start();
    const scheduledFunction = (cron.schedule as jest.Mock).mock.calls[0][1];
    await scheduledFunction();

    expect(logger.error).toHaveBeenCalledWith(expect.stringContaining(errorMessage));
  });
});
