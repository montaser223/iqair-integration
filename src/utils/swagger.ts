import swaggerJsdoc from 'swagger-jsdoc';
import swaggerUi from 'swagger-ui-express';
import { Application } from 'express';

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Air Quality API',
      version: '1.0.0',
      description: 'A simple Express Air Quality API',
    },
    servers: [
      {
        url: 'http://localhost:3000',
      },
    ],
    paths: {
      '/api/v1/air-quality': {
        get: {
          summary: 'Get Air Quality',
          description: 'Returns air quality for a given longitude and latitude.',
          parameters: [
            {
              name: 'longitude',
              in: 'query',
              required: true,
              schema: {
                type: 'number',
              },
            },
            {
              name: 'latitude',
              in: 'query',
              required: true,
              schema: {
                type: 'number',
              },
            },
          ],
          responses: {
            '200': {
              description: 'Successful response',
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    properties: {
                      Result: {
                        type: 'object',
                        properties: {
                          Pollution: {
                            type: 'object',
                            properties: {
                              ts: { type: 'string' },
                              aqius: { type: 'number' },
                              mainus: { type: 'string' },
                              aqicn: { type: 'number' },
                              maincn: { type: 'string' },
                            },
                          },
                        },
                      },
                    },
                  },
                },
              },
            },
          },
        },
      },
      '/api/v1/air-quality/most-polluted/paris': {
        get: {
          summary: 'Get when the weather is most polluted in paris',
          responses: {
            '200': {
              description: 'Successful response',
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    properties: {
                      Result: {
                        type: 'object',
                        properties: {
                          timestamp: {
                            type: 'string',
                            example: "2025-08-23T13:25:01.193Z"
                          },
                        },
                      },
                    },
                  },
                },
              },
            },
          },
        },
      },
    },
  },
  apis: [], // No need to scan files as definitions are provided directly
};

const specs = swaggerJsdoc(options);

export const setupSwagger = (app: Application) => {
  app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(specs));
};
