const { DynamoDBClient } = require('@aws-sdk/client-dynamodb');
const { DynamoDBDocumentClient, GetCommand, PutCommand, ScanCommand, UpdateCommand, DeleteCommand } = require('@aws-sdk/lib-dynamodb');
const { v4: uuidv4 } = require('uuid');

const client = new DynamoDBClient({});
const docClient = DynamoDBDocumentClient.from(client);
const tableName = process.env.TABLE_NAME;

const headers = {
  'Content-Type': 'application/json',
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, X-Amz-Date, Authorization, X-Api-Key',
};

exports.handler = async (event) => {
  console.log('Event:', JSON.stringify(event, null, 2));

  try {
    const { httpMethod, pathParameters, body } = event;
    const path = event.resource;

    switch (httpMethod) {
      case 'GET':
        if (path === '/products') {
          return await getAllProducts();
        } else if (path === '/products/{id}') {
          return await getProduct(pathParameters.id);
        }
        break;

      case 'POST':
        if (path === '/products') {
          return await createProduct(JSON.parse(body));
        }
        break;

      case 'PUT':
        if (path === '/products/{id}') {
          return await updateProduct(pathParameters.id, JSON.parse(body));
        }
        break;

      case 'DELETE':
        if (path === '/products/{id}') {
          return await deleteProduct(pathParameters.id);
        }
        break;

      default:
        return {
          statusCode: 405,
          headers,
          body: JSON.stringify({
            error: {
              code: 'METHOD_NOT_ALLOWED',
              message: 'Method not allowed'
            }
          })
        };
    }
  } catch (error) {
    console.error('Error:', error);
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({
        error: {
          code: 'INTERNAL_ERROR',
          message: 'Internal server error',
          details: error.message
        }
      })
    };
  }
};

async function getAllProducts() {
  const command = new ScanCommand({
    TableName: tableName
  });

  const result = await docClient.send(command);
  
  return {
    statusCode: 200,
    headers,
    body: JSON.stringify(result.Items || [])
  };
}

async function getProduct(productId) {
  const command = new GetCommand({
    TableName: tableName,
    Key: { productId }
  });

  const result = await docClient.send(command);
  
  if (!result.Item) {
    return {
      statusCode: 404,
      headers,
      body: JSON.stringify({
        error: {
          code: 'PRODUCT_NOT_FOUND',
          message: 'Product not found'
        }
      })
    };
  }

  return {
    statusCode: 200,
    headers,
    body: JSON.stringify(result.Item)
  };
}

async function createProduct(productData) {
  if (!productData.name || !productData.category || !productData.brand) {
    return {
      statusCode: 400,
      headers,
      body: JSON.stringify({
        error: {
          code: 'VALIDATION_ERROR',
          message: 'Missing required fields: name, category, brand'
        }
      })
    };
  }

  const product = {
    productId: uuidv4(),
    ...productData,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  const command = new PutCommand({
    TableName: tableName,
    Item: product
  });

  await docClient.send(command);

  return {
    statusCode: 201,
    headers,
    body: JSON.stringify(product)
  };
}

async function updateProduct(productId, productData) {
  // Check if product exists
  const getCommand = new GetCommand({
    TableName: tableName,
    Key: { productId }
  });

  const existingProduct = await docClient.send(getCommand);
  
  if (!existingProduct.Item) {
    return {
      statusCode: 404,
      headers,
      body: JSON.stringify({
        error: {
          code: 'PRODUCT_NOT_FOUND',
          message: 'Product not found'
        }
      })
    };
  }

  const updatedProduct = {
    ...existingProduct.Item,
    ...productData,
    productId, // Ensure ID doesn't change
    updatedAt: new Date().toISOString()
  };

  const command = new PutCommand({
    TableName: tableName,
    Item: updatedProduct
  });

  await docClient.send(command);

  return {
    statusCode: 200,
    headers,
    body: JSON.stringify(updatedProduct)
  };
}

async function deleteProduct(productId) {
  // Check if product exists
  const getCommand = new GetCommand({
    TableName: tableName,
    Key: { productId }
  });

  const existingProduct = await docClient.send(getCommand);
  
  if (!existingProduct.Item) {
    return {
      statusCode: 404,
      headers,
      body: JSON.stringify({
        error: {
          code: 'PRODUCT_NOT_FOUND',
          message: 'Product not found'
        }
      })
    };
  }

  const command = new DeleteCommand({
    TableName: tableName,
    Key: { productId }
  });

  await docClient.send(command);

  return {
    statusCode: 204,
    headers,
    body: ''
  };
}
