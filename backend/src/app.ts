import cors from "cors";
import express, { type ErrorRequestHandler } from "express";
import helmet from "helmet";

const app = express();
const allowedOrigin = process.env.CORS_ORIGIN ?? "http://localhost:5173";

app.disable("x-powered-by");
app.use(helmet());
app.use(cors({ origin: allowedOrigin }));
app.use(express.json({ limit: "64kb" }));

app.get("/api/health", (_request, response) => {
  response.status(200).json({ status: "ok" });
});

app.use((_request, response) => {
  response.status(404).json({ error: "Not found" });
});

const errorHandler: ErrorRequestHandler = (error: unknown, _request, response, _next) => {
  console.error(error);

  const status =
    typeof error === "object" &&
    error !== null &&
    "status" in error &&
    typeof error.status === "number" &&
    error.status >= 400 &&
    error.status < 500
      ? error.status
      : 500;

  response.status(status).json({
    error: status < 500 ? "Invalid request" : "Internal server error",
  });
};

app.use(errorHandler);

export default app;
