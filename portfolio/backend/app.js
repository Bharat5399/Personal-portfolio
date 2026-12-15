import express from "express";
import cors from "cors";
import helmet from "helmet";
import contactRoutes from "./routes/contact.js";

export function createApp() {
  const app = express();

  if (process.env.TRUST_PROXY) app.set("trust proxy", Number(process.env.TRUST_PROXY) || 1);

  const allowedOrigins = (process.env.CLIENT_ORIGIN || "http://localhost:5173")
    .split(",")
    .map((o) => o.trim())
    .filter(Boolean);

  app.disable("x-powered-by");
  app.use(helmet());
  app.use(cors({ origin: allowedOrigins, methods: ["POST"] }));
  app.use(express.json({ limit: "20kb" }));

  app.get("/", (_req, res) => res.json({ status: "ok", service: "bharat-portfolio-backend" }));
  app.get("/health", (_req, res) => res.json({ status: "ok" }));

  app.use("/api/contact", contactRoutes);

  app.use((_req, res) => res.status(404).json({ message: "Not found." }));

  // Central error handler: bad JSON and oversized bodies get a clean 400/413, never a stack trace.
  // eslint-disable-next-line no-unused-vars
  app.use((err, _req, res, _next) => {
    const status = err.status || err.statusCode || 500;
    if (status >= 500) console.error(err);
    res.status(status).json({ message: status >= 500 ? "Something went wrong on our end." : "Invalid request." });
  });

  return app;
}
