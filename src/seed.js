const { DynamoDBClient } = require('@aws-sdk/client-dynamodb');
const { DynamoDBDocumentClient, PutCommand, ScanCommand } = require('@aws-sdk/lib-dynamodb');
const { v4: uuidv4 } = require('uuid');

const client = new DynamoDBClient({});
const docClient = DynamoDBDocumentClient.from(client);
const tableName = process.env.TABLE_NAME;

const sampleProducts = [
  {
    name: "Wireless Headphones",
    category: "Electronics",
    brand: "TechBrand",
    price: 99.99,
    description: "High-quality wireless headphones with noise cancellation",
    specifications: {
      weight: "250g",
      batteryLife: "30 hours",
      color: "Black"
    }
  },
  {
    name: "Running Shoes",
    category: "Sports",
    brand: "SportsBrand",
    price: 129.99,
    description: "Lightweight running shoes for professional athletes",
    specifications: {
      size: "US 10",
      material: "Mesh fabric",
      color: "Blue"
    }
  },
  {
    name: "Coffee Maker",
    category: "Home Appliances",
    brand: "HomeBrand",
    price: 79.99,
    description: "Automatic drip coffee maker with programmable timer",
    specifications: {
      capacity: "12 cups",
      power: "900W",
      color: "Silver"
    }
  }
];

exports.handler = async (event) => {
  console.log('Seed event:', JSON.stringify(event, null, 2));

  try {
    // Check if data already exists
    const scanCommand = new ScanCommand({
      TableName: tableName,
      Limit: 1
    });

    const existingData = await docClient.send(scanCommand);
    
    if (existingData.Items && existingData.Items.length > 0) {
      console.log('Data already exists, skipping seed');
      return {
        Status: 'SUCCESS',
        PhysicalResourceId: 'seed-data-' + Date.now(),
        Data: { message: 'Data already exists' }
      };
    }

    // Insert sample products
    for (const productData of sampleProducts) {
      const product = {
        productId: uuidv4(),
        ...productData,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };

      const putCommand = new PutCommand({
        TableName: tableName,
        Item: product
      });

      await docClient.send(putCommand);
      console.log('Inserted product:', product.name);
    }

    return {
      Status: 'SUCCESS',
      PhysicalResourceId: 'seed-data-' + Date.now(),
      Data: { message: 'Sample data inserted successfully' }
    };

  } catch (error) {
    console.error('Error seeding data:', error);
    return {
      Status: 'FAILED',
      PhysicalResourceId: 'seed-data-' + Date.now(),
      Reason: error.message
    };
  }
};
