
const http = require("http");
const app = require("./src/app");
const connectDB = require("./src/db/db");
const { port, nodeEnv } = require("./src/config/env");
const { initSocket } = require("./src/socket");

const server = http.createServer(app);

const startServer = async () => {
  await connectDB();
  server.listen(port, () => {
    console.log(`Server running in ${nodeEnv} mode on port ${port}`);
  });
  initSocket(server);
};

startServer();

module.exports = server;
