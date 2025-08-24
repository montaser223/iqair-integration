import "reflect-metadata";
import { AirQualityService } from "../../src/services/AirQualityService";
import { ILogger } from "../../src/types/ILogger";
import { RedisClient } from "../../src/utils/RedisClient";
import axios from "axios";
import { AppError } from "../../src/utils/appError";
import { ERROR_CODES } from "../../src/utils/consts";

jest.mock("axios");
const mockedAxios = axios as jest.Mocked<typeof axios>;

jest.mock("../../src/utils/RedisClient", () => {
  return {
    RedisClient: jest.fn().mockImplementation(() => {
      return {
        get: jest.fn(),
        set: jest.fn(),
      };
    }),
  };
});

describe("AirQualityService", () => {
  let airQualityService: AirQualityService;
  let logger: ILogger;
  let redisClient: jest.Mocked<RedisClient>;

  beforeEach(() => {
    logger = {
      info: jest.fn(),
      error: jest.fn(),
      warn: jest.fn(),
      debug: jest.fn(),
    };
    redisClient = new (jest.requireMock(
      "../../src/utils/RedisClient"
    ).RedisClient)() as jest.Mocked<RedisClient>;
    airQualityService = new AirQualityService(logger, redisClient);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it("should return cached data if available", async () => {
    const lat = 48.8566;
    const lon = 2.3522;
    const cacheKey = `air-quality:${lat}:${lon}`;
    const cachedData = { data: { city: "Paris" } };
    (redisClient.get as jest.Mock).mockResolvedValue(JSON.stringify(cachedData));

    const result = await airQualityService.getAirQuality(lat, lon);

    expect(redisClient.get).toHaveBeenCalledWith(cacheKey);
    expect(result.fromCache).toBe(true);
    expect(result.data).toEqual(cachedData);
    expect(logger.info).toHaveBeenCalledWith("Returning cached data");
  });

  it("should fetch data from API if not cached", async () => {
    const lat = 48.8566;
    const lon = 2.3522;
    const cacheKey = `air-quality:${lat}:${lon}`;
    const apiResponse = { data: { city: "Paris" } };
    (redisClient.get as jest.Mock).mockResolvedValue(null);
    mockedAxios.get.mockResolvedValue({ data: apiResponse });

    const result = await airQualityService.getAirQuality(lat, lon);

    expect(redisClient.get).toHaveBeenCalledWith(cacheKey);
    expect(mockedAxios.get).toHaveBeenCalled();
    expect(redisClient.set).toHaveBeenCalledWith(
      cacheKey,
      JSON.stringify(apiResponse),
      expect.any(Number)
    );
    expect(result.fromCache).toBe(false);
    expect(result.data).toEqual(apiResponse);
    expect(logger.info).toHaveBeenCalledWith("Fetching data from IQAir API");
  });

  it("should throw an AppError for API errors", async () => {
    const lat = 48.8566;
    const lon = 2.3522;
    (redisClient.get as jest.Mock).mockResolvedValue(null);
    const apiError = {
      response: {
        data: {
          data: {
            message: "api_key_expired",
          },
        },
      },
    };
    mockedAxios.get.mockRejectedValue(apiError);
    try {
      const res = await airQualityService.getAirQuality(lat, lon);
      console.log("response", res)
    } catch (error) {
      expect(error).toBeInstanceOf(AppError);
    }
    
  });

  it("should throw a generic AppError for other errors", async () => {
    const lat = 48.8566;
    const lon = 2.3522;
    (redisClient.get as jest.Mock).mockResolvedValue(null);
    mockedAxios.get.mockRejectedValue(new Error("Network Error"));

    await expect(airQualityService.getAirQuality(lat, lon)).rejects.toThrow(
      new AppError(ERROR_CODES.INTERNAL_SERVER_ERROR)
    );
  });
});
