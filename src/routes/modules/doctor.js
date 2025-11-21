import express from "express";
import { v4 as uuidv4 } from "uuid";
const router = express.Router();

// Create availability slot
router.post('/:doctorId/availability', async (req,res)=>{
  const { doctorId } = req.params;
  const { start_at, end_at } = req.body;
  const slotId = uuidv4();
  await req.ctx.db.query(
    `INSERT INTO availability_slots(id, doctor_id, start_at, end_at) VALUES($1,$2,$3,$4)`,
    [slotId, doctorId, start_at, end_at]
  );
  res.status(201).json({ id: slotId });
});

// Search doctors (very basic)
router.get('/search', async (req,res)=>{
  const q = req.query.q || '';
  const { rows } = await req.ctx.db.query('SELECT id, name, specialization FROM doctors WHERE name ILIKE $1 LIMIT 20', [`%${q}%`]);
  res.json(rows);
});

export default router;
