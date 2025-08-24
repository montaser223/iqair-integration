import "reflect-metadata";
import { InversifyExpressServer } from "inversify-express-utils";
import * as express from "express";
import { ILogger } from "../../src/types/ILogger";
import { TYPES } from "../../src/types/types";
import request from "supertest";
import "../../src/controllers/AirQualityController";
import { container } from "../../src/inversify.config";

describe("AirQualityController Integration", () => {
  let server: InversifyExpressServer;
  let app: express.Application;

  beforeAll(() => {
    container.rebind<ILogger>(TYPES.ILogger).toConstantValue({
      info: jest.fn(),
      error: jest.fn(),
      warn: jest.fn(),
      debug: jest.fn(),
    });
    container.rebind<any>(TYPES.RedisClient).toConstantValue({
      get: jest.fn(),
      set: jest.fn(),
    });

    server = new InversifyExpressServer(container, null, {rootPath: "/api/v1"});
    app = server.build();
  });

  it("should return air quality data for a valid request", async () => {
    const lat = 48.8566;
    const lon = 2.3522;
    const response = await request(app).get(`/api/v1/air-quality?latitude=${lat}&longitude=${lon}`);

    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty("pollution");
  });

  it("should return a 400 error for a request with missing parameters", async () => {
     const response = await request(app).get("/api/v1/air-quality");
     expect(response.status).toBe(400);
  });
});
