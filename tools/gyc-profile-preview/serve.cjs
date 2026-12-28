// Local review only. Serve a fresh origin and an explicit set of app assets.
const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "../..");
const read = file => fs.readFileSync(path.join(root, file));

function previewAssets() {
  const original = read("index.html").toString();
  const html = original
    .replace(/<script async src="https:\/\/cdn\.sheetjs\.com\/[^"]+"><\/script>/, "")
    .replace('<script defer src="js/pwa.js"></script>', "")
    .replace('<link rel="manifest" href="./manifest.webmanifest">', "");

  const assets = new Map([["/index.html", { type: "text/html", body: html }]]);
  const types = { ".css": "text/css", ".js": "text/javascript", ".png": "image/png" };
  for (const [, file] of html.matchAll(/(?:src|href)="((?:js\/|assets\/|script\.js|style\.css)[\w./-]*)"/g)) {
    const type = types[path.extname(file)];
    if (type && !file.includes("..")) assets.set("/" + file, { type, body: read(file) });
  }
  return assets;
}

if (require.main === module) {
  const assets = previewAssets();
  const server = http.createServer((request, response) => {
    const asset = assets.get(request.url);
    if (request.method !== "GET" || !asset) {
      response.writeHead(404).end();
      return;
    }
    response.writeHead(200, {
      "Content-Type": asset.type + (asset.type.startsWith("text/") ? "; charset=utf-8" : ""),
      "Cache-Control": "no-store",
      "Referrer-Policy": "no-referrer",
      "Content-Security-Policy": "default-src 'self'; style-src 'self' 'unsafe-inline'; connect-src 'none'; worker-src 'none'"
    });
    response.end(asset.body);
  });
  server.listen(0, "127.0.0.1", () => {
    console.log(`Local Profile preview · http://127.0.0.1:${server.address().port}/index.html`);
  });
}

module.exports = { previewAssets };
