CREATE TABLE invoices (
  id bigint PRIMARY KEY,
  issued_at timestamptz NOT NULL,
  total_cents bigint NOT NULL
);
