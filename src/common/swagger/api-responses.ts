import { ApiResponse } from '@nestjs/swagger';

export const ApiResponses = {
  Unauthorized: () =>
    ApiResponse({
      status: 401,
      description: 'Unauthorized (invalid/missing token)',
      schema: {
        example: {
          statusCode: 401,
          message: 'Unauthorized',
        },
      },
    }),

  Forbidden: () =>
    ApiResponse({
      status: 403,
      description: 'Forbidden (insufficient permissions)',
      schema: {
        example: {
          statusCode: 403,
          message: 'You are not authorized to execute this action',
          error: 'Forbidden',
        },
      },
    }),

  BadRequest: () =>
    ApiResponse({
      status: 400,
      description: 'Bad Request (invalid data)',
      schema: {
        example: {
          statusCode: 400,
          message: ['Validation error message'],
          error: 'Bad Request',
        },
      },
    }),

  NotFound: (entityName = 'Entity') =>
    ApiResponse({
      status: 404,
      description: `${entityName} not found`,
      schema: {
        example: {
          statusCode: 404,
          message: `${entityName} not found`,
        },
      },
    }),

  Conflict: (message = 'Conflict') =>
    ApiResponse({
      status: 409,
      description: message,
      schema: {
        example: {
          statusCode: 409,
          message: message,
          error: 'Conflict',
        },
      },
    }),

  InternalServerError: () =>
    ApiResponse({
      status: 500,
      description: 'Internal Server Error',
      schema: {
        example: {
          statusCode: 500,
          message: 'Internal server error',
        },
      },
    }),
};

export const EntityApiResponses = {
  UserNotFound: () => ApiResponses.NotFound('User'),
  EmailConflict: () => ApiResponses.Conflict('Email already exists'),
};
