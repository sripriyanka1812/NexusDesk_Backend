import 'dotenv/config.js';
import app from './app.js';
import connectDB from './config/database.js';

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log(`API: http://localhost:${PORT}/api`);
  console.log(`Health check: http://localhost:${PORT}/api/health`);

  setInterval(async () => {
    try {
      const response = await fetch('https://nexusdesk-backend-3zdn.onrender.com/api');

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const data = await response.json();

      console.log('[14-min interval] API call successful:', data);
    } catch (error) {
      console.error('[14-min interval] API call failed:', error.message);
    }
  }, 14 * 60 * 1000);
});
  } catch (error) {
    console.error('Server startup error:', error);
    process.exit(1);
  }
};

startServer();
