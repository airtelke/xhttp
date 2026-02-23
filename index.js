const http = require("http");
const httpProxy = require("http-proxy");

const PORT = process.env.PORT || 3000;

// Create a proxy server with WebSocket support
const proxy = httpProxy.createProxyServer({
  target: "http://46.101.47.130:80", // note http for normal requests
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

// Create HTTP server
const server = http.createServer((req, res) => {
  // Forward all requests exactly as they are
  proxy.web(req, res);
});

// Handle WebSocket upgrade requests
server.on("upgrade", (req, socket, head) => {
  proxy.ws(req, socket, head);
});

server.listen(PORT, () => {
  console.log(`Full proxy running on port ${PORT}`);
});







