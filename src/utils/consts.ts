

export const HTTP_STATUS = {
    OK: 200,
    CREATED: 201,
    BAD_REQUEST: 400,
    UNAUTHORIZED: 401,
    FORBIDDEN: 403,
    NOT_FOUND: 404,
    INTERNAL_SERVER_ERROR: 500,
    NO_CONTENT: 204,
    TOO_MENY_REQUESTS: 429
};


export const ERROR_CODES: {[key: string]: {
    code: string,
    message: string,
    statusCode: number
}} = {
    VALIDATION_ERROR: {
        code: 'VALIDATION_ERROR',
        message: 'One or more validation errors occurred.',
        statusCode: HTTP_STATUS.BAD_REQUEST,
    },
    NOT_FOUND: {
        code: 'NOT_FOUND',
        message: 'Resource not found.',
        statusCode: HTTP_STATUS.NOT_FOUND,
    },
    INTERNAL_SERVER_ERROR: {
        code: 'INTERNAL_SERVER_ERROR',
        message: 'An unexpected internal server error occurred.',
        statusCode: HTTP_STATUS.INTERNAL_SERVER_ERROR,
    },
    UNAUTHORIZED: {
        code: 'UNAUTHORIZED',
        message: 'Authentication required or invalid credentials.',
        statusCode: HTTP_STATUS.UNAUTHORIZED,
    },
    FORBIDDEN: {
        code: 'FORBIDDEN',
        message: 'Access to this resource is forbidden.',
        statusCode: HTTP_STATUS.FORBIDDEN,
    },
    incorrect_api_key: {
        code: 'UNAUTHORIZED',
        message: "invalid api key",
        statusCode: HTTP_STATUS.BAD_REQUEST
    },
    call_limit_reached: {
        code: "TOO MANY REQUESTS",
        message: "your minute/monthly limit is reached",
        statusCode: HTTP_STATUS.TOO_MENY_REQUESTS
    },
    api_key_expired: {
        code: "UNAUTHORIZED",
        message: "API key is expired",
        statusCode: HTTP_STATUS.BAD_REQUEST
    },
    ip_location_failed: {
        code: "BAD REQUEST",
        message: "service is unable to locate IP address of request",
        statusCode: HTTP_STATUS.BAD_REQUEST
    },
    no_nearest_station: {
        code: "NOT FOUND",
        message: "there is no nearest station within specified radius",
        statusCode: HTTP_STATUS.NOT_FOUND
    },
    feature_not_available: {
        code: "FORBIDDEN",
        message: "you are trying to requests a feature that is not available in chosen subscription plan",
        statusCode: HTTP_STATUS.FORBIDDEN
    },
    too_many_requests: {
        code: "TOO MANY REQUESTS",
        message: "you have made more than 10 calls per second",
        statusCode: HTTP_STATUS.TOO_MENY_REQUESTS
    }
};
