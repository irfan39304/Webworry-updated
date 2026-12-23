/** Serves the finished website in out/ on this computer. Needs only Node. */
import { createReadStream, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { createGzip } from "node:zlib";

const root = fileURLToPath(new URL("../out", import.meta.url));
const port = Number(process.env.PORT) || 3100;

const types = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".jpg": "image/jpeg",
  ".js": "text/javascript; charset=utf-8",
  ".png": "image/png",
  ".txt": "text/plain; charset=utf-8",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
  ".xml": "application/xml; charset=utf-8",
};
const compressed = new Set([".css", ".html", ".js", ".txt", ".xml"]);

const isFile = (path) => statSync(path, { throwIfNoEntry: false })?.isFile();

function findFile(url) {
  try {
    const path = join(root, decodeURIComponent(url.split("?")[0]));
    if (!path.startsWith(root + sep)) return undefined;
    return [path, join(path, "index.html")].find(isFile);
  } catch {
    return undefined;
  }
}

const server = createServer((request, response) => {
  const found = findFile(request.url ?? "/");
  const file = found ?? join(root, "404.html");
  const type = extname(file);
  const zip =
    compressed.has(type) &&
    /\bgzip\b/.test(request.headers["accept-encoding"] ?? "");

  response.writeHead(found ? 200 : 404, {
    "Content-Type": types[type] ?? "application/octet-stream",
    "Cache-Control": "no-cache",
    ...(zip && { "Content-Encoding": "gzip" }),
  });
  const body = createReadStream(file);
  if (zip) body.pipe(createGzip()).pipe(response);
  else body.pipe(response);
});

server.on("error", (error) => {
  console.error(
    error.code === "EADDRINUSE"
      ? `Port ${port} is already in use. The website may already be running at http://localhost:${port}`
      : error.message,
  );
  process.exit(1);
});

if (!isFile(join(root, "index.html"))) {
  console.error("Run npm run build first. It creates the out folder.");
  process.exit(1);
}

server.listen(port, "127.0.0.1", () => {
  console.log(`WebWorry is running at http://localhost:${port}`);
  console.log("Keep this window open. Press Ctrl+C to stop.");
});
