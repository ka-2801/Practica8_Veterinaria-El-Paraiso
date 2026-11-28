CREATE TABLE public.contact_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  nombre text NOT NULL CHECK (char_length(nombre) BETWEEN 1 AND 100),
  correo text NOT NULL CHECK (char_length(correo) BETWEEN 3 AND 255),
  telefono text NOT NULL CHECK (char_length(telefono) BETWEEN 7 AND 20),
  mascota text NOT NULL CHECK (char_length(mascota) BETWEEN 1 AND 60),
  motivo text NOT NULL CHECK (motivo IN ('consulta','vacunas','estetica','otro')),
  mensaje text NOT NULL CHECK (char_length(mensaje) BETWEEN 1 AND 1000),
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT INSERT ON public.contact_submissions TO anon, authenticated;
GRANT ALL ON public.contact_submissions TO service_role;
ALTER TABLE public.contact_submissions ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Cualquiera puede enviar una solicitud" ON public.contact_submissions FOR INSERT TO anon, authenticated WITH CHECK (true);