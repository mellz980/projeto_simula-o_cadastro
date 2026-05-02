-- Tabela de Agendamentos para o Evento Beneficente
-- Utilize este código no SQL Editor do seu projeto Supabase

CREATE TABLE IF NOT EXISTS appointments (
  id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  name TEXT NOT NULL,
  cpf TEXT NOT NULL,
  service TEXT NOT NULL, -- 'eye_exam' ou 'haircut'
  time_slot TEXT NOT NULL, -- Formato '08:00', '09:00', etc.
  created_at TIMESTAMPTZ DEFAULT NOW(),
  
  -- Garante que um horário para um serviço específico não seja agendado duas vezes
  CONSTRAINT unique_service_time UNIQUE (service, time_slot)
);

-- Habilitar Row Level Security (opcional, mas recomendado no Supabase)
ALTER TABLE appointments ENABLE ROW LEVEL SECURITY;

-- Criar política para permitir que qualquer pessoa insira dados (público para o evento)
CREATE POLICY "Permitir inserções públicas" ON appointments
  FOR INSERT WITH CHECK (true);

-- Criar política para permitir que qualquer pessoa visualize os horários (para ver disponibilidade)
CREATE POLICY "Permitir visualização pública" ON appointments
  FOR SELECT USING (true);
