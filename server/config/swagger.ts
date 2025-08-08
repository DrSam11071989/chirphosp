import swaggerJSDoc from 'swagger-jsdoc';
import { SwaggerDefinition } from 'swagger-jsdoc';

const swaggerDefinition: SwaggerDefinition = {
  openapi: '3.0.0',
  info: {
    title: 'Chirp Elite Club Platform API',
    version: '2.0.0',
    description: `
      Comprehensive API documentation for the Chirp Elite Club and Hospitality Management Platform.
      
      This platform provides world-class club management capabilities including:
      - Member management and authentication
      - Event planning and management
      - Feedback and analytics systems
      - Club administration tools
      - Premium hospitality services
      
      ## Authentication
      Most endpoints require authentication via JWT tokens. Include the token in the Authorization header:
      \`Authorization: Bearer <your-jwt-token>\`
      
      ## Rate Limiting
      API calls are rate limited to prevent abuse. Current limits:
      - 100 requests per minute for authenticated users
      - 20 requests per minute for unauthenticated users
      
      ## Response Format
      All API responses follow a consistent format:
      \`\`\`json
      {
        "success": true|false,
        "data": <response_data>,
        "message": "Human readable message",
        "errors": [...] // Only present on errors
      }
      \`\`\`
    `,
    contact: {
      name: 'Chirp Platform Team',
      email: 'api-support@chirp.com',
      url: 'https://chirp-platform.com/support'
    },
    license: {
      name: 'Proprietary',
      url: 'https://chirp-platform.com/license'
    },
    termsOfService: 'https://chirp-platform.com/terms'
  },
  servers: [
    {
      url: 'https://api.chirp-platform.com/v2',
      description: 'Production server'
    },
    {
      url: 'https://staging-api.chirp-platform.com/v2',
      description: 'Staging server'
    },
    {
      url: 'http://localhost:3030/api',
      description: 'Development server'
    }
  ],
  components: {
    securitySchemes: {
      bearerAuth: {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
        description: 'JWT token obtained from /auth/login endpoint'
      },
      apiKey: {
        type: 'apiKey',
        in: 'header',
        name: 'X-API-Key',
        description: 'API key for server-to-server communication'
      }
    },
    schemas: {
      User: {
        type: 'object',
        required: ['id', 'email', 'name', 'role'],
        properties: {
          id: {
            type: 'string',
            format: 'uuid',
            description: 'Unique user identifier'
          },
          email: {
            type: 'string',
            format: 'email',
            description: 'User email address'
          },
          name: {
            type: 'string',
            minLength: 1,
            maxLength: 100,
            description: 'Full name of the user'
          },
          role: {
            type: 'string',
            enum: ['chirp-admin', 'club-admin', 'club-member'],
            description: 'User role determining access permissions'
          },
          avatar: {
            type: 'string',
            description: 'User avatar URL or initials'
          },
          club: {
            type: 'string',
            description: 'Associated club name (null for chirp-admins)'
          },
          tier: {
            type: 'string',
            enum: ['Bronze', 'Silver', 'Gold', 'Platinum', 'Diamond'],
            description: 'Membership tier (for club members)'
          },
          createdAt: {
            type: 'string',
            format: 'date-time',
            description: 'Account creation timestamp'
          },
          lastLogin: {
            type: 'string',
            format: 'date-time',
            description: 'Last login timestamp'
          }
        }
      },
      Club: {
        type: 'object',
        required: ['id', 'name', 'type'],
        properties: {
          id: {
            type: 'string',
            format: 'uuid',
            description: 'Unique club identifier'
          },
          name: {
            type: 'string',
            minLength: 1,
            maxLength: 200,
            description: 'Club name'
          },
          type: {
            type: 'string',
            enum: ['country-club', 'golf-club', 'yacht-club', 'city-club', 'athletic-club'],
            description: 'Type of club'
          },
          location: {
            $ref: '#/components/schemas/Location'
          },
          memberCount: {
            type: 'integer',
            minimum: 0,
            description: 'Current number of active members'
          },
          features: {
            type: 'array',
            items: {
              type: 'string'
            },
            description: 'List of club features and amenities'
          },
          settings: {
            $ref: '#/components/schemas/ClubSettings'
          }
        }
      },
      Event: {
        type: 'object',
        required: ['id', 'title', 'date', 'type'],
        properties: {
          id: {
            type: 'string',
            format: 'uuid',
            description: 'Unique event identifier'
          },
          title: {
            type: 'string',
            minLength: 1,
            maxLength: 200,
            description: 'Event title'
          },
          description: {
            type: 'string',
            maxLength: 2000,
            description: 'Detailed event description'
          },
          date: {
            type: 'string',
            format: 'date-time',
            description: 'Event date and time'
          },
          type: {
            type: 'string',
            enum: ['dining', 'social', 'sports', 'cultural', 'business', 'wellness'],
            description: 'Type of event'
          },
          capacity: {
            type: 'integer',
            minimum: 1,
            description: 'Maximum number of attendees'
          },
          registrations: {
            type: 'integer',
            minimum: 0,
            description: 'Current number of registrations'
          },
          location: {
            type: 'string',
            description: 'Event location within the club'
          },
          status: {
            type: 'string',
            enum: ['draft', 'published', 'cancelled', 'completed'],
            description: 'Current event status'
          }
        }
      },
      Feedback: {
        type: 'object',
        required: ['id', 'type', 'rating', 'userId'],
        properties: {
          id: {
            type: 'string',
            format: 'uuid',
            description: 'Unique feedback identifier'
          },
          type: {
            type: 'string',
            enum: ['service', 'event', 'facility', 'dining', 'general'],
            description: 'Type of feedback'
          },
          rating: {
            type: 'integer',
            minimum: 1,
            maximum: 5,
            description: 'Numeric rating (1-5 stars)'
          },
          comment: {
            type: 'string',
            maxLength: 1000,
            description: 'Optional feedback comment'
          },
          userId: {
            type: 'string',
            format: 'uuid',
            description: 'ID of user who provided feedback'
          },
          createdAt: {
            type: 'string',
            format: 'date-time',
            description: 'Feedback submission timestamp'
          },
          isAnonymous: {
            type: 'boolean',
            description: 'Whether feedback was submitted anonymously'
          }
        }
      },
      Location: {
        type: 'object',
        properties: {
          address: {
            type: 'string',
            description: 'Street address'
          },
          city: {
            type: 'string',
            description: 'City name'
          },
          state: {
            type: 'string',
            description: 'State or province'
          },
          zipCode: {
            type: 'string',
            description: 'Postal code'
          },
          country: {
            type: 'string',
            description: 'Country name'
          },
          coordinates: {
            type: 'object',
            properties: {
              latitude: {
                type: 'number',
                minimum: -90,
                maximum: 90
              },
              longitude: {
                type: 'number',
                minimum: -180,
                maximum: 180
              }
            }
          }
        }
      },
      ClubSettings: {
        type: 'object',
        properties: {
          timezone: {
            type: 'string',
            description: 'Club timezone'
          },
          businessHours: {
            type: 'object',
            description: 'Operating hours for each day of the week'
          },
          contactInfo: {
            type: 'object',
            properties: {
              phone: { type: 'string' },
              email: { type: 'string', format: 'email' },
              website: { type: 'string', format: 'uri' }
            }
          },
          features: {
            type: 'object',
            description: 'Enabled features and configurations'
          }
        }
      },
      ApiResponse: {
        type: 'object',
        required: ['success'],
        properties: {
          success: {
            type: 'boolean',
            description: 'Indicates if the request was successful'
          },
          data: {
            description: 'Response data (varies by endpoint)'
          },
          message: {
            type: 'string',
            description: 'Human-readable response message'
          },
          errors: {
            type: 'array',
            items: {
              type: 'object',
              properties: {
                field: { type: 'string' },
                message: { type: 'string' },
                code: { type: 'string' }
              }
            },
            description: 'Validation or other errors (only present on failure)'
          },
          meta: {
            type: 'object',
            description: 'Additional metadata (pagination, etc.)'
          }
        }
      },
      Error: {
        type: 'object',
        required: ['success', 'message'],
        properties: {
          success: {
            type: 'boolean',
            enum: [false],
            description: 'Always false for error responses'
          },
          message: {
            type: 'string',
            description: 'Error message'
          },
          errors: {
            type: 'array',
            items: {
              type: 'object'
            },
            description: 'Detailed error information'
          },
          code: {
            type: 'string',
            description: 'Error code for programmatic handling'
          }
        }
      }
    },
    responses: {
      UnauthorizedError: {
        description: 'Authentication information is missing or invalid',
        content: {
          'application/json': {
            schema: {
              $ref: '#/components/schemas/Error'
            },
            example: {
              success: false,
              message: 'Authentication required',
              code: 'AUTH_REQUIRED'
            }
          }
        }
      },
      ForbiddenError: {
        description: 'Insufficient permissions for this resource',
        content: {
          'application/json': {
            schema: {
              $ref: '#/components/schemas/Error'
            },
            example: {
              success: false,
              message: 'Insufficient permissions',
              code: 'FORBIDDEN'
            }
          }
        }
      },
      NotFoundError: {
        description: 'Resource not found',
        content: {
          'application/json': {
            schema: {
              $ref: '#/components/schemas/Error'
            },
            example: {
              success: false,
              message: 'Resource not found',
              code: 'NOT_FOUND'
            }
          }
        }
      },
      ValidationError: {
        description: 'Validation errors in request data',
        content: {
          'application/json': {
            schema: {
              $ref: '#/components/schemas/Error'
            },
            example: {
              success: false,
              message: 'Validation failed',
              errors: [
                {
                  field: 'email',
                  message: 'Invalid email format',
                  code: 'INVALID_EMAIL'
                }
              ]
            }
          }
        }
      },
      RateLimitError: {
        description: 'Rate limit exceeded',
        content: {
          'application/json': {
            schema: {
              $ref: '#/components/schemas/Error'
            },
            example: {
              success: false,
              message: 'Rate limit exceeded. Try again in 60 seconds.',
              code: 'RATE_LIMIT_EXCEEDED'
            }
          }
        }
      }
    }
  },
  security: [
    {
      bearerAuth: []
    }
  ],
  tags: [
    {
      name: 'Authentication',
      description: 'User authentication and authorization endpoints'
    },
    {
      name: 'Users',
      description: 'User management operations'
    },
    {
      name: 'Clubs',
      description: 'Club management and information'
    },
    {
      name: 'Events',
      description: 'Event planning and management'
    },
    {
      name: 'Feedback',
      description: 'Member feedback and ratings'
    },
    {
      name: 'Analytics',
      description: 'Analytics and reporting endpoints'
    },
    {
      name: 'Health',
      description: 'System health and monitoring'
    }
  ]
};

const options = {
  definition: swaggerDefinition,
  apis: [
    './server/routes/*.ts',
    './server/models/*.ts',
    './server/controllers/*.ts'
  ],
};

export const specs = swaggerJSDoc(options);
export default specs;
