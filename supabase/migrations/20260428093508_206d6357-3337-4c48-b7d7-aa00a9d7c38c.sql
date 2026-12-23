DROP POLICY IF EXISTS "Anyone can submit booking inquiries" ON public.booking_inquiries;
DROP POLICY IF EXISTS "Anyone can submit wedding inquiries" ON public.wedding_inquiries;

CREATE POLICY "Visitors can submit valid booking inquiries"
ON public.booking_inquiries
FOR INSERT
TO anon, authenticated
WITH CHECK (
  status = 'new'
  AND name IS NOT NULL
  AND phone IS NOT NULL
  AND check_in IS NOT NULL
  AND check_out IS NOT NULL
  AND room_type IS NOT NULL
  AND guests BETWEEN 1 AND 40
  AND check_out > check_in
  AND char_length(trim(name)) BETWEEN 2 AND 120
  AND char_length(trim(phone)) BETWEEN 7 AND 30
  AND char_length(trim(room_type)) BETWEEN 2 AND 80
);

CREATE POLICY "Visitors can submit valid wedding inquiries"
ON public.wedding_inquiries
FOR INSERT
TO anon, authenticated
WITH CHECK (
  status = 'new'
  AND name IS NOT NULL
  AND phone IS NOT NULL
  AND event_date IS NOT NULL
  AND guests BETWEEN 1 AND 3000
  AND char_length(trim(name)) BETWEEN 2 AND 120
  AND char_length(trim(phone)) BETWEEN 7 AND 30
  AND (notes IS NULL OR char_length(trim(notes)) <= 1000)
);