import express from "express";
import dotenv from "dotenv";
import { initTelemetry } from "./lib/telemetry.js";
import { initDb } from "./lib/db.js";
import { initRedis } from "./lib/redis.js";
import apiRouter from "./routes/api.js";
import pino from "pino";
import rateLimit from "express-rate-limit";

dotenv.config();
const logger = pino();

await initTelemetry();
const pool = await initDb();
const redis = await initRedis();

const app = express();
app.use(express.json());

// Basic rate limiting
app.use(rateLimit({
  windowMs: 60 * 1000,
  max: 120
}));

// Attach simple request id and logger
app.use((req,res,next)=>{
  req.ctx = { db: pool, cache: redis, logger };
  next();
});

app.use("/api", apiRouter);

// health
app.get("/health", (req,res)=> res.json({ status: "ok", uptime: process.uptime() }));

const port = process.env.PORT || 4000;
app.listen(port, ()=> logger.info(`Server listening on ${port}`));
