const http = require("http");
const httpProxy = require("http-proxy");

// Create a proxy server with WebSocket support
const proxy = httpProxy.createProxyServer({
  target: "http://70.34.194.73:80", // note http for normal requests
  ws: true,
  changeOrigin: true,
});

// Handle proxy errors
proxy.on("error", (err, req, res) => {
  console.error("Proxy error:", err.message);
  if (res && !res.headersSent) {
    res.writeHead(502, { "Content-Type": "text/plain" });
    res.end("Bad Gateway");
  }
});

// Handle HTTP requests (proxy them to the target)
const handleRequest = (req, res) => {
  proxy.web(req, res); // Forward all requests exactly as they are
};

// Handle WebSocket upgrade requests
const handleUpgrade = (req, socket, head) => {
  proxy.ws(req, socket, head); // Forward WebSocket upgrade request
};

// Export the proxy functions (if needed for AWS Lambda or other environments)
module.exports = {
  handleRequest,
  handleUpgrade,
};

