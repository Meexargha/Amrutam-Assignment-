/**
 * Lightweight DB migration runner for scaffold.
 * For assignment demo only — use proper migration tool (eg. flyway, knex, sqitch) in production.
 */
import fs from "fs";
import path from "path";
import { initDb } from "../lib/db.js";
import dotenv from "dotenv";
dotenv.config();

async function run(){
  const db = await initDb();
  const sql = fs.readFileSync(path.join(process.cwd(), 'src/sql/schema.sql'), 'utf8');
  await db.query(sql);
  console.log("Schema applied");
  process.exit(0);
}
run();
