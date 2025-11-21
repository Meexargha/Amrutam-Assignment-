import express from "express";
import { v4 as uuidv4 } from "uuid";
const router = express.Router();

// Create consultation (idempotent by idempotency-key header)
router.post('/', async (req,res)=>{
  const idempotencyKey = req.header('Idempotency-Key');
  const { patient_id, doctor_id, slot_id } = req.body;
  const client = await req.ctx.db.connect();
  try{
    await client.query('BEGIN');
    // Basic idempotency: check existing record
    if (idempotencyKey){
      const { rows } = await client.query('SELECT id FROM consultations WHERE idempotency_key=$1', [idempotencyKey]);
      if (rows.length) {
        await client.query('COMMIT');
        return res.status(200).json({ id: rows[0].id, idempotent: true });
      }
    }
    // Lock the slot row to avoid race
    await client.query('SELECT id FROM availability_slots WHERE id=$1 FOR UPDATE', [slot_id]);
    const consultationId = uuidv4();
    await client.query(
      `INSERT INTO consultations(id, patient_id, doctor_id, slot_id, status, idempotency_key)
       VALUES($1,$2,$3,$4,$5,$6)`,
      [consultationId, patient_id, doctor_id, slot_id, 'scheduled', idempotencyKey]
    );
    await client.query('COMMIT');
    res.status(201).json({ id: consultationId });
  }catch(e){
    await client.query('ROLLBACK');
    req.ctx.logger.error({ err: e }, 'Failed creating consultation');
    res.status(500).json({ error: 'booking_failed' });
  }finally{
    client.release();
  }
});

router.get('/:id', async (req,res)=>{
  const { rows } = await req.ctx.db.query('SELECT * FROM consultations WHERE id=$1', [req.params.id]);
  if (!rows.length) return res.status(404).json({ error: 'not_found' });
  res.json(rows[0]);
});

export default router;
