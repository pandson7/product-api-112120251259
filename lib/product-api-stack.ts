import * as cdk from 'aws-cdk-lib';
import * as lambda from 'aws-cdk-lib/aws-lambda';
import * as dynamodb from 'aws-cdk-lib/aws-dynamodb';
import * as apigateway from 'aws-cdk-lib/aws-apigateway';
import * as iam from 'aws-cdk-lib/aws-iam';
import { Construct } from 'constructs';

export class ProductApiStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    // DynamoDB Table
    const productsTable = new dynamodb.Table(this, 'ProductsTable112120251259', {
      tableName: 'Products112120251259',
      partitionKey: { name: 'productId', type: dynamodb.AttributeType.STRING },
      billingMode: dynamodb.BillingMode.PROVISIONED,
      readCapacity: 5,
      writeCapacity: 5,
      removalPolicy: cdk.RemovalPolicy.DESTROY,
    });

    // Enable auto scaling
    productsTable.autoScaleReadCapacity({
      minCapacity: 1,
      maxCapacity: 10,
    }).scaleOnUtilization({
      targetUtilizationPercent: 70,
    });

    productsTable.autoScaleWriteCapacity({
      minCapacity: 1,
      maxCapacity: 10,
    }).scaleOnUtilization({
      targetUtilizationPercent: 70,
    });

    // Lambda Function
    const productHandler = new lambda.Function(this, 'ProductHandler112120251259', {
      runtime: lambda.Runtime.NODEJS_18_X,
      handler: 'index.handler',
      code: lambda.Code.fromAsset('src'),
      environment: {
        TABLE_NAME: productsTable.tableName,
      },
      timeout: cdk.Duration.seconds(30),
    });

    // Grant DynamoDB permissions to Lambda
    productsTable.grantReadWriteData(productHandler);

    // API Gateway
    const api = new apigateway.RestApi(this, 'ProductApi112120251259', {
      restApiName: 'Product API 112120251259',
      description: 'API for managing product specifications',
      defaultCorsPreflightOptions: {
        allowOrigins: apigateway.Cors.ALL_ORIGINS,
        allowMethods: apigateway.Cors.ALL_METHODS,
        allowHeaders: ['Content-Type', 'X-Amz-Date', 'Authorization', 'X-Api-Key'],
      },
    });

    // Lambda Integration
    const lambdaIntegration = new apigateway.LambdaIntegration(productHandler);

    // API Routes
    const products = api.root.addResource('products');
    products.addMethod('GET', lambdaIntegration); // GET /products
    products.addMethod('POST', lambdaIntegration); // POST /products

    const product = products.addResource('{id}');
    product.addMethod('GET', lambdaIntegration); // GET /products/{id}
    product.addMethod('PUT', lambdaIntegration); // PUT /products/{id}
    product.addMethod('DELETE', lambdaIntegration); // DELETE /products/{id}

    // Data seeding Lambda
    const seedHandler = new lambda.Function(this, 'SeedHandler112120251259', {
      runtime: lambda.Runtime.NODEJS_18_X,
      handler: 'seed.handler',
      code: lambda.Code.fromAsset('src'),
      environment: {
        TABLE_NAME: productsTable.tableName,
      },
      timeout: cdk.Duration.seconds(60),
    });

    productsTable.grantReadWriteData(seedHandler);

    // Custom Resource to seed data
    const seedProvider = new cdk.custom_resources.Provider(this, 'SeedProvider112120251259', {
      onEventHandler: seedHandler,
    });

    new cdk.CustomResource(this, 'SeedData112120251259', {
      serviceToken: seedProvider.serviceToken,
    });

    // Outputs
    new cdk.CfnOutput(this, 'ApiUrl', {
      value: api.url,
      description: 'Product API URL',
    });

    new cdk.CfnOutput(this, 'TableName', {
      value: productsTable.tableName,
      description: 'DynamoDB Table Name',
    });
  }
}
