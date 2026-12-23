CREATE TABLE public.table_reservations (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  reservation_date DATE NOT NULL,
  reservation_time TIME NOT NULL,
  guests INTEGER NOT NULL,
  special_request TEXT,
  status TEXT NOT NULL DEFAULT 'new',
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.table_reservations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Visitors can submit valid table reservations"
ON public.table_reservations
FOR INSERT
TO anon, authenticated
WITH CHECK (
  status = 'new'
  AND name IS NOT NULL
  AND phone IS NOT NULL
  AND reservation_date IS NOT NULL
  AND reservation_time IS NOT NULL
  AND guests >= 1 AND guests <= 40
  AND char_length(trim(name)) BETWEEN 2 AND 120
  AND char_length(trim(phone)) BETWEEN 7 AND 30
  AND (special_request IS NULL OR char_length(trim(special_request)) <= 1000)
);