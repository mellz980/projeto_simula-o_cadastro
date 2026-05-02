require('dotenv').config();
const express = require('express');
const cors = require('cors');
const supabase = require('./database');

const app = express();
const PORT = process.env.PORT || 3002;

app.use(cors());
app.use(express.json());

// List of all possible time slots
const ALL_SLOTS = [
  '08:00', '09:00', '10:00', '11:00', '12:00', '13:00',
  '14:00', '15:00', '16:00', '17:00', '18:00'
];

// GET /api/slots?service=eye_exam
app.get('/api/slots', async (req, res) => {
  const { service } = req.query;
  
  if (!service) {
    return res.status(400).json({ error: 'Service is required' });
  }

  try {
    const { data: rows, error } = await supabase
      .from('appointments')
      .select('time_slot')
      .eq('service', service);

    if (error) {
      console.error('Erro ao buscar slots no Supabase:', error);
      return res.status(500).json({ error: error.message });
    }
    
    const occupiedSlots = rows.map(row => row.time_slot);
    const availableSlots = ALL_SLOTS.map(slot => ({
      time: slot,
      available: !occupiedSlots.includes(slot)
    }));

    res.json(availableSlots);
  } catch (err) {
    console.error('Erro interno na rota /slots:', err);
    res.status(500).json({ error: err.message });
  }
});

// POST /api/appointments
app.post('/api/appointments', async (req, res) => {
  const { name, cpf, service, timeSlot } = req.body;

  if (!name || !cpf || !service || !timeSlot) {
    return res.status(400).json({ error: 'All fields are required' });
  }

  try {
    const { data, error } = await supabase
      .from('appointments')
      .insert([
        { name, cpf, service, time_slot: timeSlot }
      ])
      .select();

    if (error) {
      if (error.code === '23505') { 
        return res.status(400).json({ error: 'Este horário já foi preenchido por outra pessoa.' });
      }
      console.error('Erro ao inserir agendamento no Supabase:', error);
      return res.status(500).json({ error: error.message });
    }
    
    res.status(201).json({
      id: data[0].id,
      message: 'Agendamento realizado com sucesso!'
    });
  } catch (err) {
    console.error('Erro interno na rota /appointments:', err);
    res.status(500).json({ error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
