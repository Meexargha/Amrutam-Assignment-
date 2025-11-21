import express from "express";
import { v4 as uuidv4 } from "uuid";
const router = express.Router();

// NOTE: This is a scaffold. Replace with secure password hashing and MFA.
router.post('/register', async (req, res) => {
  const { email, name } = req.body;
  const userId = uuidv4();
  // Persist minimal user record (for scaffold, no password handling)
  await req.ctx.db.query('INSERT INTO users(id, email, name, role) VALUES($1,$2,$3,$4)',
    [userId, email, name, 'patient']);
  res.status(201).json({ id: userId });
});

router.post('/login', async (req, res) => {
  // Scaffold: return dummy token
  res.json({ access_token: 'REPLACE_ME', refresh_token: 'REPLACE_ME' });
});

export default router;
