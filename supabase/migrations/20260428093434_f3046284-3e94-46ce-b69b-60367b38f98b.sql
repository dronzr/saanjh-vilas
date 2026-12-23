CREATE TABLE public.booking_inquiries (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL CHECK (char_length(name) <= 120),
  phone TEXT NOT NULL CHECK (char_length(phone) <= 30),
  check_in DATE NOT NULL,
  check_out DATE NOT NULL,
  guests INTEGER NOT NULL CHECK (guests > 0 AND guests <= 40),
  room_type TEXT NOT NULL CHECK (char_length(room_type) <= 80),
  status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'contacted', 'confirmed', 'closed')),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

CREATE TABLE public.wedding_inquiries (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL CHECK (char_length(name) <= 120),
  phone TEXT NOT NULL CHECK (char_length(phone) <= 30),
  event_date DATE NOT NULL,
  guests INTEGER NOT NULL CHECK (guests > 0 AND guests <= 3000),
  notes TEXT CHECK (char_length(notes) <= 1000),
  status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'contacted', 'confirmed', 'closed')),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.booking_inquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.wedding_inquiries ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit booking inquiries"
ON public.booking_inquiries
FOR INSERT
TO anon, authenticated
WITH CHECK (true);

CREATE POLICY "Anyone can submit wedding inquiries"
ON public.wedding_inquiries
FOR INSERT
TO anon, authenticated
WITH CHECK (true);

CREATE INDEX idx_booking_inquiries_created_at ON public.booking_inquiries(created_at DESC);
CREATE INDEX idx_wedding_inquiries_created_at ON public.wedding_inquiries(created_at DESC);