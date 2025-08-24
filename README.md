# Air Quality API

This project is a RESTful API that provides air quality information for a given geographical location (latitude and longitude). It integrates with the IQAir API to fetch real-time air pollution data. The project also includes a cron job that periodically fetches and stores the air quality data for Paris, France.

## Features

- Get real-time air quality data for any longitude and latitude.
- Cron job to periodically fetch and store air quality data for a specific location.
- API documentation using Swagger.
- Dependency Injection using InversifyJS.
- Centralized error handling.

## Technologies Used

### Core
- **Node.js**: JavaScript runtime environment.
- **Express**: Web framework for Node.js.
- **TypeScript**: Superset of JavaScript that adds static typing.
- **InversifyJS**: A powerful and lightweight inversion of control container for TypeScript & JavaScript.
- **MongoDB**: NoSQL database for storing air quality data.
- **Mongoose**: Object Data Modeling (ODM) library for MongoDB and Node.js.
- **Redis**: In-memory data structure store, used for caching.
- **Axios**: Promise-based HTTP client for the browser and Node.js.
- **Joi**: Object schema description language and validator for JavaScript objects.
- **dotenv**: Loads environment variables from a `.env` file.
- **Log4js**: A logging framework for Node.js.
- **Node-cron**: A simple cron-like job scheduler for Node.js.

### Development & Testing
- **Jest**: A delightful JavaScript Testing Framework with a focus on simplicity.
- **Supertest**: Super-agent driven library for testing Node.js HTTP servers.
- **ts-jest**: A Jest transformer with source map support that lets you use Jest to test projects written in TypeScript.
- **Nodemon**: A utility that will monitor for any changes in your source and automatically restart your server.

## Project Structure

```
.
├── src
│   ├── controllers     # Express controllers
│   ├── cron            # Cron jobs
│   ├── middlewares     # Express middlewares
│   ├── models          # Mongoose models and DTOs
│   ├── repositories    # Data access layer
│   ├── services        # Business logic
│   ├── types           # Type definitions
│   └── utils           # Utility functions
├── test
│   ├── unit            # Unit tests
│   └── integration     # Integration tests
├── .gitignore
├── jest.config.js
├── Dockerfile
├── package.json
├── tsconfig.json
└── README.md
```

## Installation

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    ```
2.  **Navigate to the project directory:**
    ```bash
    cd iqair-integration
    ```
3.  **Install dependencies:**
    ```bash
    npm install
    ```
4.  **Create a `.env` file** by copying the example file:
    ```bash
    cp .env.example .env
    ```
5.  **Update the `.env` file** with your specific configuration, such as your database connection string and API keys.

## Usage

### Development

To run the server in development mode with hot-reloading:

```bash
npm run dev
```

### Production

1.  **Build the project:**
    ```bash
    npm run build
    ```
2.  **Start the server:**
    ```bash
    npm start
    ```

The server will be running at `http://localhost:3000`.

## API Documentation

This project uses **Swagger** for API documentation. Swagger UI provides a user-friendly interface to explore and interact with the API endpoints.

### Accessing the Documentation

Once the server is running, you can access the Swagger documentation by navigating to:

`http://localhost:3000/api-docs`

The documentation provides detailed information about available endpoints, required parameters, and response schemas.

## Running Tests

To run the test suite:

```bash
npm test
