const axios = require('axios');

const BASE_URL = 'http://localhost:3000';

async function testAPIs() {
  console.log('🧪 Testing Shipping Charge Estimator APIs\n');
  console.log('='.repeat(60));

  try {
    console.log('\n1️⃣ Testing Health Endpoint...');
    const healthResponse = await axios.get(`${BASE_URL}/health`);
    console.log('✅ Health check passed:', healthResponse.data);

    console.log('\n2️⃣ Testing Get Nearest Warehouse...');
    const warehouseResponse = await axios.get(`${BASE_URL}/api/v1/warehouse/nearest`, {
      params: {
        sellerId: 'seller-001',
        productId: 'prod-001'
      }
    });
    console.log('✅ Nearest warehouse:', warehouseResponse.data.data.warehouse.name);
    console.log('   Location:', warehouseResponse.data.data.warehouse.location);
    console.log('   From cache:', warehouseResponse.data.data.fromCache);

    console.log('\n3️⃣ Testing Get Shipping Charge (Standard)...');
    const shippingStandard = await axios.get(`${BASE_URL}/api/v1/shipping-charge`, {
      params: {
        warehouseId: 'wh-001',
        customerId: 'cust-001',
        deliverySpeed: 'standard'
      }
    });
    console.log('✅ Shipping calculation (Standard):');
    console.log('   Distance:', shippingStandard.data.data.distance, 'km');
    console.log('   Transport Mode:', shippingStandard.data.data.transportMode);
    console.log('   Total Charge: ₹', shippingStandard.data.data.totalShippingCharge);

    console.log('\n4️⃣ Testing Get Shipping Charge (Express)...');
    const shippingExpress = await axios.get(`${BASE_URL}/api/v1/shipping-charge`, {
      params: {
        warehouseId: 'wh-002',
        customerId: 'cust-003',
        deliverySpeed: 'express'
      }
    });
    console.log('✅ Shipping calculation (Express):');
    console.log('   Distance:', shippingExpress.data.data.distance, 'km');
    console.log('   Transport Mode:', shippingExpress.data.data.transportMode);
    console.log('   Total Charge: ₹', shippingExpress.data.data.totalShippingCharge);
    console.log('   Breakdown:', shippingExpress.data.data.breakdown);

    console.log('\n5️⃣ Testing Combined Shipping Calculation...');
    const combinedResponse = await axios.post(`${BASE_URL}/api/v1/shipping-charge/calculate`, {
      sellerId: 'seller-001',
      customerId: 'cust-002',
      deliverySpeed: 'express',
      productId: 'prod-001'
    });
    console.log('✅ Combined calculation:');
    console.log('   Product weight:', combinedResponse.data.data.shippingDetails.weight, 'kg');
    console.log('   Distance:', combinedResponse.data.data.shippingDetails.distance, 'km');
    console.log('   Transport Mode:', combinedResponse.data.data.shippingDetails.transportMode);
    console.log('   Nearest Warehouse:', combinedResponse.data.data.nearestWarehouse.name);
    console.log('   Total Shipping Charge: ₹', combinedResponse.data.data.shippingCharge);

    console.log('\n6️⃣ Testing Error Handling (Invalid ID)...');
    try {
      await axios.get(`${BASE_URL}/api/v1/warehouse/nearest`, {
        params: {
          sellerId: 'invalid-seller',
          productId: 'prod-001'
        }
      });
    } catch (error) {
      console.log('✅ Error handling works:', error.response.data.error.message);
    }

    console.log('\n7️⃣ Testing Caching...');
    const start = Date.now();
    await axios.get(`${BASE_URL}/api/v1/warehouse/nearest`, {
      params: {
        sellerId: 'seller-002',
        productId: 'prod-003'
      }
    });
    const firstCall = Date.now() - start;

    const start2 = Date.now();
    const cachedResponse = await axios.get(`${BASE_URL}/api/v1/warehouse/nearest`, {
      params: {
        sellerId: 'seller-002',
        productId: 'prod-003'
      }
    });
    const secondCall = Date.now() - start2;

    console.log('✅ Caching works:');
    console.log('   First call:', firstCall, 'ms');
    console.log('   Second call (cached):', secondCall, 'ms');
    console.log('   From cache:', cachedResponse.data.data.fromCache);

    console.log('\n' + '='.repeat(60));
    console.log('✅ All API tests passed successfully!');
    console.log('='.repeat(60) + '\n');

  } catch (error) {
    console.error('❌ Test failed:', error.message);
    if (error.response) {
      console.error('   Response:', error.response.data);
    }
    process.exit(1);
  }
}

testAPIs();
