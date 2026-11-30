CREATE TABLE public.orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  pickup_code text NOT NULL UNIQUE,
  customer_name text NOT NULL,
  phone text NOT NULL,
  pickup_time text NOT NULL,
  items jsonb NOT NULL,
  total_inr integer NOT NULL,
  status text NOT NULL DEFAULT 'pending',
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT ALL ON public.orders TO service_role;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;