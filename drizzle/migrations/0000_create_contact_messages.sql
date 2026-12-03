CREATE TABLE public.contact_messages (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 name text NOT NULL CHECK (char_length(btrim(name)) BETWEEN 2 AND 100),
 email text NOT NULL CHECK (char_length(email) BETWEEN 3 AND 254 AND email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
 subject text NOT NULL CHECK (char_length(btrim(subject)) BETWEEN 3 AND 200),
 message text NOT NULL CHECK (char_length(btrim(message)) BETWEEN 10 AND 5000),
 created_at timestamptz NOT NULL DEFAULT now()
);
GRANT INSERT ON public.contact_messages TO anon, authenticated;
GRANT ALL ON public.contact_messages TO service_role;
ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Visitors can send contact messages" ON public.contact_messages FOR INSERT TO anon, authenticated WITH CHECK (true);