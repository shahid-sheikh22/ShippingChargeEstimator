import dotenv from 'dotenv';
import { createApp } from './app';

dotenv.config();

const PORT = process.env.PORT || 3000;
const app = createApp();

app.listen(PORT, () => {
  console.log(`
  ╔═══════════════════════════════════════════════════════════╗
  ║   Shipping Charge Estimator API                          ║
  ║   Server is running on http://localhost:${PORT}           ║
  ║   Environment: ${process.env.NODE_ENV || 'development'}                              ║
  ╚═══════════════════════════════════════════════════════════╝
  `);
  console.log('\n📦 Available Routes:');
  console.log('   GET  /health');
  console.log('   GET  /api/v1/warehouse/nearest');
  console.log('   GET  /api/v1/shipping-charge');
  console.log('   POST /api/v1/shipping-charge/calculate');
  console.log('');
});

process.on('unhandledRejection', (err: Error) => {
  console.error('Unhandled Rejection:', err);
  process.exit(1);
});

process.on('uncaughtException', (err: Error) => {
  console.error('Uncaught Exception:', err);
  process.exit(1);
});
