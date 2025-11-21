-- Minimal schema for scaffold. Extend for production.
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

CREATE TABLE IF NOT EXISTS users (
  id uuid PRIMARY KEY,
  email text UNIQUE,
  name text,
  role text,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS doctors (
  id uuid PRIMARY KEY,
  name text,
  specialization text,
  profile jsonb,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS availability_slots (
  id uuid PRIMARY KEY,
  doctor_id uuid REFERENCES doctors(id),
  start_at timestamptz NOT NULL,
  end_at timestamptz NOT NULL,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS consultations (
  id uuid PRIMARY KEY,
  patient_id uuid REFERENCES users(id),
  doctor_id uuid REFERENCES doctors(id),
  slot_id uuid REFERENCES availability_slots(id),
  status text,
  idempotency_key text,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS prescriptions (
  id uuid PRIMARY KEY,
  consultation_id uuid REFERENCES consultations(id),
  payload jsonb,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS payments (
  id uuid PRIMARY KEY,
  consultation_id uuid REFERENCES consultations(id),
  amount_cents integer,
  provider jsonb,
  status text,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS audit_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid,
  action text,
  resource_type text,
  resource_id uuid,
  meta jsonb,
  created_at timestamptz DEFAULT now()
);
