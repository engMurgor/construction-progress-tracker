const app = require('./app');
const net = require('net');

const START_PORT = parseInt(process.env.PORT) || 5000;

// Function to find a free port
function findFreePort(port, callback) {
  const tester = net.createServer()
    .once('error', () => {
      // Port is taken — try next port
      findFreePort(port + 1, callback);
    })
    .once('listening', () => {
      tester.close(() => callback(port));
    })
    .listen(port);
}

// Start backend
findFreePort(START_PORT, (freePort) => {
  app.listen(freePort, () => {
    console.log(`🚀 Backend running at: http://localhost:${freePort}`);
  });
});
