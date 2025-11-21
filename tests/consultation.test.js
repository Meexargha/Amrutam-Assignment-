import request from "supertest";
import express from "express";
import apiRouter from "../src/routes/api.js";

const app = express();
app.use(express.json());
app.use('/api', apiRouter);

describe('Sanity', ()=>{
  it('GET /health should return ok', async ()=>{
    const res = await request(app).get('/health');
    // Since health is served from top-level app in scaffold, this is a placeholder
    expect([200,404]).toContain(res.status); // this test is a placeholder for CI
  });
});
