-- Схема БД: users + operations

CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  username TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS operations (
  id SERIAL PRIMARY KEY,
  operation_date DATE NOT NULL,
  product TEXT NOT NULL,
  quantity NUMERIC NOT NULL,
  price NUMERIC,
  supplier TEXT,
  comment TEXT,
  created_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now(),
  -- Уникальность: если все эти поля совпадают — запись считается дубликатом
  UNIQUE(operation_date, product, quantity, price, supplier, comment)
);

CREATE INDEX IF NOT EXISTS idx_operations_date ON operations(operation_date);
