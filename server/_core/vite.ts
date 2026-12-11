import express, { type Express } from "express";
import fs from "fs";
import { type Server } from "http";
import { nanoid } from "nanoid";
import path from "path";
import { createServer as createViteServer } from "vite";
import viteConfig from "../../vite.config";
import { injectSeoIntoHtml, resolveSeoForRoute } from "../seo";

export async function setupVite(app: Express, server: Server) {
  const serverOptions = {
    middlewareMode: true,
    hmr: { server },
    allowedHosts: true as const,
  };

  const vite = await createViteServer({
    ...viteConfig,
    configFile: false,
    // Keep the file-serving limits of vite.config.ts; only the options above differ here.
    server: { ...viteConfig.server, ...serverOptions },
    appType: "custom",
  });

  app.use(vite.middlewares);
  app.use("*", async (req, res, next) => {
    const url = req.originalUrl;

    try {
      const clientTemplate = path.resolve(
        import.meta.dirname,
        "../..",
        "client",
        "index.html"
      );

      // always reload the index.html file from disk in case it changes
      let template = await fs.promises.readFile(clientTemplate, "utf-8");
      template = template.replace(
        `src="/src/main.tsx"`,
        `src="/src/main.tsx?v=${nanoid()}"`
      );
      const seoPayload = await resolveSeoForRoute(url);
      template = injectSeoIntoHtml(template, seoPayload);
      const page = await vite.transformIndexHtml(url, template);
      res.status(seoPayload.status).set({ "Content-Type": "text/html; charset=utf-8" }).end(page);
    } catch (e) {
      vite.ssrFixStacktrace(e as Error);
      next(e);
    }
  });
}

export function serveStatic(app: Express) {
  const distPath =
    process.env.NODE_ENV === "development"
      ? path.resolve(import.meta.dirname, "../..", "dist", "public")
      : path.resolve(import.meta.dirname, "public");
  if (!fs.existsSync(distPath)) {
    console.error(
      `Could not find the build directory: ${distPath}, make sure to build the client first`
    );
  }

  app.use(
    express.static(distPath, {
      index: false,
    })
  );

  app.use("*", async (req, res) => {
    const indexPath = path.resolve(distPath, "index.html");
    try {
      const template = await fs.promises.readFile(indexPath, "utf-8");
      const seoPayload = await resolveSeoForRoute(req.originalUrl);
      const html = injectSeoIntoHtml(template, seoPayload);
      res
        .status(seoPayload.status)
        .set({ "Content-Type": "text/html; charset=utf-8" })
        .send(html);
    } catch {
      res.status(500).send("Unable to load application shell.");
    }
  });
}
