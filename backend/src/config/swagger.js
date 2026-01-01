import swaggerJsdoc from 'swagger-jsdoc';

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Bike Inspection API',
      version: '1.0.0',
      description: 'API documentation for Bike Inspection & Refurb Flow System',
      contact: {
        name: 'API Support',
      },
    },
    servers: [
      {
        url: 'http://localhost:3001/api',
        description: 'Development server',
      },
    ],
    components: {
      schemas: {
        Bike: {
          type: 'object',
          required: ['make', 'model', 'year', 'purchasePrice'],
          properties: {
            _id: {
              type: 'string',
              description: 'Unique identifier for the bike',
              example: '507f1f77bcf86cd799439011',
            },
            make: {
              type: 'string',
              description: 'Bike manufacturer',
              example: 'Trek',
            },
            model: {
              type: 'string',
              description: 'Bike model',
              example: 'Mountain Bike 100',
            },
            year: {
              type: 'number',
              description: 'Manufacturing year',
              example: 2020,
            },
            purchasePrice: {
              type: 'number',
              description: 'Purchase price in dollars',
              example: 300,
            },
            status: {
              type: 'string',
              enum: ['pending', 'inspected', 'purchased', 'rejected'],
              description: 'Current status of the bike',
              example: 'pending',
            },
            createdAt: {
              type: 'string',
              format: 'date-time',
              description: 'Creation timestamp',
            },
            updatedAt: {
              type: 'string',
              format: 'date-time',
              description: 'Last update timestamp',
            },
          },
        },
        Inspection: {
          type: 'object',
          required: ['bikeId'],
          properties: {
            _id: {
              type: 'string',
              description: 'Unique identifier for the inspection',
              example: '507f1f77bcf86cd799439012',
            },
            bikeId: {
              type: 'string',
              description: 'Reference to the bike being inspected',
              example: '507f1f77bcf86cd799439011',
            },
            status: {
              type: 'string',
              enum: ['draft', 'submitted'],
              description: 'Inspection status',
              example: 'draft',
            },
            totalRefurbCost: {
              type: 'number',
              description: 'Total cost to refurbish the bike',
              example: 145.0,
            },
            decision: {
              type: 'string',
              enum: ['BUY', 'REJECT'],
              description: 'Final decision based on inspection',
              example: 'REJECT',
            },
            summary: {
              type: 'string',
              description: 'Auto-generated inspection summary',
              example: 'Inspection completed for Trek Mountain Bike 100 (2020)...',
            },
            submittedAt: {
              type: 'string',
              format: 'date-time',
              description: 'Submission timestamp',
            },
            createdAt: {
              type: 'string',
              format: 'date-time',
              description: 'Creation timestamp',
            },
            updatedAt: {
              type: 'string',
              format: 'date-time',
              description: 'Last update timestamp',
            },
          },
        },
        InspectionPoint: {
          type: 'object',
          required: ['inspectionId', 'category', 'name'],
          properties: {
            _id: {
              type: 'string',
              description: 'Unique identifier for the inspection point',
            },
            inspectionId: {
              type: 'string',
              description: 'Reference to the inspection',
            },
            category: {
              type: 'string',
              description: 'Category of the inspection point (predefined or custom)',
              example: 'Frame',
            },
            name: {
              type: 'string',
              description: 'Name/description of the inspection point',
              example: 'Frame Structure',
            },
            status: {
              type: 'string',
              enum: ['pass', 'fail'],
              description: 'Status of the inspection point',
              example: 'pass',
            },
            notes: {
              type: 'string',
              description: 'Additional notes',
              example: 'Frame is in good condition',
            },
            order: {
              type: 'number',
              description: 'Display order',
              example: 1,
            },
          },
        },
        Defect: {
          type: 'object',
          required: ['inspectionPointId', 'type', 'severity', 'description', 'refurbCost'],
          properties: {
            _id: {
              type: 'string',
              description: 'Unique identifier for the defect',
            },
            inspectionPointId: {
              type: 'string',
              description: 'Reference to the inspection point',
            },
            type: {
              type: 'string',
              description: 'Type of defect',
              example: 'Rust',
            },
            severity: {
              type: 'string',
              enum: ['minor', 'major', 'critical'],
              description: 'Severity of the defect',
              example: 'critical',
            },
            description: {
              type: 'string',
              description: 'Detailed description of the defect',
              example: 'Chain has significant rust that affects functionality',
            },
            refurbCost: {
              type: 'number',
              description: 'Cost to fix this defect',
              example: 30.0,
            },
          },
        },
        Media: {
          type: 'object',
          required: ['inspectionPointId', 'type', 'url'],
          properties: {
            _id: {
              type: 'string',
              description: 'Unique identifier for the media',
            },
            inspectionPointId: {
              type: 'string',
              description: 'Reference to the inspection point',
            },
            type: {
              type: 'string',
              enum: ['image', 'video'],
              description: 'Type of media',
              example: 'image',
            },
            url: {
              type: 'string',
              description: 'URL/path to the media file',
              example: 'https://mock-storage.example.com/chain-rust-image.jpg',
            },
          },
        },
        Error: {
          type: 'object',
          properties: {
            error: {
              type: 'string',
              description: 'Error message',
            },
          },
        },
      },
    },
  },
  apis: ['./src/routes/*.js', './src/controllers/*.js'], // Paths to files containing OpenAPI definitions
};

const swaggerSpec = swaggerJsdoc(options);

export default swaggerSpec;
