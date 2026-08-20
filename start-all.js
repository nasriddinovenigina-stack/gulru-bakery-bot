// Runs both bots (customer-facing + admin) as one process, so a single
// hosting service can run the whole thing. Restarts either one if it crashes.
const { spawn } = require("child_process");
const path = require("path");
const http = require("http");

function launch(script) {
  const proc = spawn(process.execPath, [path.join(__dirname, script)], { stdio: "inherit" });
  proc.on("exit", (code) => {
    console.error(`${script} exited with code ${code}, restarting in 5s...`);
    setTimeout(() => launch(script), 5000);
  });
}

launch("bot.js");
launch("admin-bot.js");

// The bots talk to Telegram directly and don't serve a website, but Render
// (and similar hosts) expect a "web service" to answer on a port to know it's alive.
const port = process.env.PORT || 3000;
http
  .createServer((req, res) => {
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("Gulru Bakery bots are running.");
  })
  .listen(port, () => {
    console.log(`Health check server listening on port ${port}`);
  });
