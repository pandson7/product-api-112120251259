# Product API

A serverless REST API built with AWS CDK for managing product specifications stored in DynamoDB.

## Architecture

- **API Gateway**: RESTful API endpoints with CORS support
- **Lambda Functions**: Node.js 18.x runtime for business logic
- **DynamoDB**: NoSQL database with flexible JSON schema
- **CDK**: Infrastructure as Code deployment

## API Endpoints

### Base URL
```
https://y23lpntw53.execute-api.us-east-1.amazonaws.com/prod/
```

### Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/products` | Get all products |
| GET | `/products/{id}` | Get product by ID |
| POST | `/products` | Create new product |
| PUT | `/products/{id}` | Update existing product |
| DELETE | `/products/{id}` | Delete product |

## Product Schema

```json
{
  "productId": "string (UUID)",
  "name": "string (required)",
  "category": "string (required)",
  "brand": "string (required)",
  "price": "number",
  "description": "string",
  "specifications": {
    "key": "value"
  },
  "createdAt": "string (ISO timestamp)",
  "updatedAt": "string (ISO timestamp)"
}
```

## Sample Data

The API comes pre-loaded with sample products:
- Wireless Headphones (Electronics)
- Running Shoes (Sports)
- Coffee Maker (Home Appliances)

## API Usage Examples

### Get All Products
```bash
curl -X GET "https://y23lpntw53.execute-api.us-east-1.amazonaws.com/prod/products"
```

### Get Specific Product
```bash
curl -X GET "https://y23lpntw53.execute-api.us-east-1.amazonaws.com/prod/products/{productId}"
```

### Create Product
```bash
curl -X POST "https://y23lpntw53.execute-api.us-east-1.amazonaws.com/prod/products" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Gaming Laptop",
    "category": "Electronics",
    "brand": "GamerBrand",
    "price": 1299.99,
    "description": "High-performance gaming laptop",
    "specifications": {
      "processor": "Intel i7",
      "memory": "16GB RAM"
    }
  }'
```

### Update Product
```bash
curl -X PUT "https://y23lpntw53.execute-api.us-east-1.amazonaws.com/prod/products/{productId}" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Updated Product Name",
    "price": 999.99
  }'
```

### Delete Product
```bash
curl -X DELETE "https://y23lpntw53.execute-api.us-east-1.amazonaws.com/prod/products/{productId}"
```

## Error Responses

The API returns standardized error responses:

```json
{
  "error": {
    "code": "ERROR_CODE",
    "message": "Human readable error message"
  }
}
```

### HTTP Status Codes
- `200`: Success
- `201`: Created
- `204`: No Content (successful deletion)
- `400`: Bad Request (validation errors)
- `404`: Not Found
- `500`: Internal Server Error

## Deployment

### Prerequisites
- AWS CLI configured
- Node.js 18+ installed
- CDK CLI installed

### Deploy
```bash
npm install
npm run deploy
```

### Destroy
```bash
npm run destroy
```

## AWS Resources Created

- DynamoDB Table: `Products112120251259`
- Lambda Functions: Product handler and data seeder
- API Gateway: REST API with CORS
- IAM Roles: Least privilege access policies
- CloudWatch Logs: For monitoring and debugging

## Performance Features

- DynamoDB auto-scaling enabled
- API response time < 2 seconds
- CORS configured for web clients
- Comprehensive error handling
- Input validation and sanitization

## Security

- IAM roles with least privilege access
- API Gateway request validation
- Input sanitization in Lambda functions
- CloudWatch logging for monitoring
