# Product API Architecture Diagrams

This folder contains AWS architecture diagrams for the Product API project, generated based on the technical design specifications.

## Generated Diagrams

### 1. Product API Architecture (`product-api-architecture.png`)
- **Purpose**: High-level overview of the system architecture
- **Components**: 
  - Client/User interface
  - API Gateway for request handling
  - Lambda function (ProductHandler) for business logic
  - DynamoDB table for data storage
  - CloudWatch for logging and monitoring
- **Flow**: Shows the basic request flow from client through API Gateway to Lambda and DynamoDB

### 2. Product API Detailed Flow (`product-api-detailed-flow.png`)
- **Purpose**: Detailed view of API endpoints and data flow
- **Components**:
  - Multiple client types (Web and Mobile)
  - API Gateway with specific REST endpoints:
    - GET /products (list all products)
    - GET /products/{id} (get specific product)
    - POST /products (create new product)
    - PUT /products/{id} (update existing product)
    - DELETE /products/{id} (delete product)
  - Lambda function handling all CRUD operations
  - DynamoDB table for persistence
  - CloudWatch for monitoring
- **Flow**: Shows how different API endpoints connect to the same Lambda function

### 3. Product API Security Architecture (`product-api-security.png`)
- **Purpose**: Security and IAM configuration overview
- **Components**:
  - API Gateway with security features (rate limiting, CORS)
  - Lambda function with IAM execution role
  - IAM policies for DynamoDB access and CloudWatch logging
  - Security controls and permissions
- **Flow**: Demonstrates the security layer and IAM permissions flow

## Architecture Summary

The Product API follows a serverless three-tier architecture:

1. **Presentation Layer**: API Gateway handles HTTP requests, CORS, and rate limiting
2. **Logic Layer**: Single Lambda function processes all CRUD operations
3. **Data Layer**: DynamoDB table stores product information with flexible schema

## Key Features

- **Serverless**: No server management required
- **Scalable**: Auto-scaling based on demand
- **Cost-effective**: Pay-per-use pricing model
- **Secure**: IAM roles and policies for least privilege access
- **Monitored**: CloudWatch integration for logging and metrics

## Technical Specifications

- **Runtime**: Node.js (latest version)
- **Database**: DynamoDB with on-demand billing
- **API**: REST API with 5 endpoints for full CRUD operations
- **Security**: IAM-based access control with specific policies
- **Monitoring**: CloudWatch Logs for application logging

Generated on: 2025-11-21
