# Technical Design Document

## Architecture Overview

The Product API is a serverless REST API built using AWS services with Node.js runtime. The system follows a simple three-tier architecture:

1. **API Gateway** - Handles HTTP requests and routing
2. **Lambda Functions** - Business logic and data processing
3. **DynamoDB** - NoSQL database for product data storage

## System Components

### API Gateway
- RESTful API endpoints for product operations
- Request validation and transformation
- CORS configuration for web clients
- Rate limiting and throttling

### Lambda Functions
- **ProductHandler** - Single Lambda function handling all CRUD operations
- Node.js runtime (latest version)
- Environment variables for DynamoDB table configuration
- Error handling and logging

### DynamoDB Table
- Table Name: `Products`
- Partition Key: `productId` (String)
- Flexible schema supporting JSON attributes
- On-demand billing mode for cost optimization

## Data Model

### Product Schema
```json
{
  "productId": "string (UUID)",
  "name": "string",
  "category": "string",
  "brand": "string",
  "price": "number",
  "description": "string",
  "specifications": {
    "weight": "string",
    "dimensions": "string",
    "color": "string"
  },
  "createdAt": "string (ISO timestamp)",
  "updatedAt": "string (ISO timestamp)"
}
```

## API Endpoints

### GET /products
- Returns all products
- Response: Array of product objects
- Status: 200 OK

### GET /products/{id}
- Returns specific product by ID
- Response: Single product object
- Status: 200 OK, 404 Not Found

### POST /products
- Creates new product
- Request: Product object (without ID)
- Response: Created product with generated ID
- Status: 201 Created, 400 Bad Request

### PUT /products/{id}
- Updates existing product
- Request: Product object
- Response: Updated product object
- Status: 200 OK, 404 Not Found, 400 Bad Request

### DELETE /products/{id}
- Deletes product by ID
- Response: Empty
- Status: 204 No Content, 404 Not Found

## Sample Data

The system will include the following sample products:

```json
[
  {
    "name": "Wireless Headphones",
    "category": "Electronics",
    "brand": "TechBrand",
    "price": 99.99,
    "description": "High-quality wireless headphones with noise cancellation",
    "specifications": {
      "weight": "250g",
      "batteryLife": "30 hours",
      "color": "Black"
    }
  },
  {
    "name": "Running Shoes",
    "category": "Sports",
    "brand": "SportsBrand",
    "price": 129.99,
    "description": "Lightweight running shoes for professional athletes",
    "specifications": {
      "size": "US 10",
      "material": "Mesh fabric",
      "color": "Blue"
    }
  },
  {
    "name": "Coffee Maker",
    "category": "Home Appliances",
    "brand": "HomeBrand",
    "price": 79.99,
    "description": "Automatic drip coffee maker with programmable timer",
    "specifications": {
      "capacity": "12 cups",
      "power": "900W",
      "color": "Silver"
    }
  }
]
```

## Infrastructure as Code

### CDK Stack Components
- API Gateway REST API
- Lambda Function with Node.js runtime
- DynamoDB Table with on-demand billing
- IAM Roles and Policies
- CloudWatch Logs

### Deployment
- Single CDK stack deployment
- No CI/CD pipeline required
- Environment-specific configuration via CDK context

## Security Considerations

- IAM roles with least privilege access
- API Gateway request validation
- Input sanitization in Lambda functions
- CloudWatch logging for monitoring

## Performance Requirements

- API response time: < 2 seconds
- DynamoDB read/write capacity: On-demand
- Lambda timeout: 30 seconds
- API Gateway timeout: 29 seconds

## Error Handling

### Standard Error Response Format
```json
{
  "error": {
    "code": "ERROR_CODE",
    "message": "Human readable error message",
    "details": "Additional error details"
  }
}
```

### HTTP Status Codes
- 200: Success
- 201: Created
- 204: No Content
- 400: Bad Request
- 404: Not Found
- 500: Internal Server Error
