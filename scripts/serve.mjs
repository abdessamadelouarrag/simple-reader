import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { resolve, extname, sep } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const port = Number(process.env.PORT || 3000);
const types = {
  ".html": "text/html",
  ".css": "text/css",
  ".js": "text/javascript",
  ".json": "application/json",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".woff2": "font/woff2",
  ".ttf": "font/ttf",
};

createServer(async (req, res) => {
  try {
    const pathname = decodeURIComponent(
      new URL(req.url, "http://localhost").pathname,
    );
    const path = resolve(
      root,
      "." + (pathname === "/" ? "/reader.html" : pathname),
    );
    const relative = path.slice(root.length);
    if (
      !path.startsWith(root) ||
      relative.split(sep).some((part) => part.startsWith(".")) ||
      relative.includes("node_modules")
    ) {
      res.writeHead(403).end("Forbidden");
      return;
    }
    if (!(await stat(path)).isFile()) throw new Error("Not a file");
    const body = await readFile(path);
    res.writeHead(200, {
      "Content-Type":
        (types[extname(path)] || "application/octet-stream") +
        ([".html", ".css", ".js", ".json"].includes(extname(path))
          ? "; charset=utf-8"
          : ""),
      "X-Content-Type-Options": "nosniff",
    });
    res.end(body);
  } catch {
    res.writeHead(404, { "Content-Type": "text/plain" }).end("Not found");
  }
}).listen(port, "127.0.0.1", () =>
  console.log(`Boston English Center: http://localhost:${port}`),
);
