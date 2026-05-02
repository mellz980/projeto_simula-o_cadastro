import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Scissors, Eye, CheckCircle, User, CreditCard } from 'lucide-react';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

function App() {
  const [step, setStep] = useState('form'); // form, success
  const [formData, setFormData] = useState({
    name: '',
    cpf: '',
    service: 'eye_exam',
    timeSlot: ''
  });
  const [slots, setSlots] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (formData.service) {
      fetchSlots(formData.service);
    }
  }, [formData.service]);

  const fetchSlots = async (service) => {
    try {
      const response = await axios.get(`${API_URL}/slots`, {
        params: { service }
      });
      setSlots(response.data);
    } catch (err) {
      console.error("Error fetching slots", err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.timeSlot) {
      setError("Por favor, selecione um horário.");
      return;
    }

    setLoading(true);
    setError(null);
    try {
      await axios.post(`${API_URL}/appointments`, formData);
      setStep('success');
    } catch (err) {
      setError(err.response?.data?.error || "Ocorreu um erro ao agendar.");
    } finally {
      setLoading(false);
    }
  };

  if (step === 'success') {
    return (
      <div className="container success-screen">
        <div className="check-icon">
          <CheckCircle size={48} />
        </div>
        <h1>Agendamento Confirmado!</h1>
        <p className="subtitle">Obrigado, {formData.name.split(' ')[0]}. Seu horário para {formData.service === 'eye_exam' ? 'Exame de Vista' : 'Corte de Cabelo'} foi reservado para às {formData.timeSlot}.</p>
        <button className="btn-submit" onClick={() => window.location.reload()}>Realizar Novo Agendamento</button>
      </div>
    );
  }

  return (
    <div className="container">
      <h1>Evento Beneficente</h1>
      <p className="subtitle">Iniciativa da Prefeitura para o Bem-Estar da População</p>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label><User size={14} style={{marginRight: 6}}/> Nome Completo</label>
          <input 
            type="text" 
            placeholder="Digite seu nome"
            required
            value={formData.name}
            onChange={(e) => setFormData({...formData, name: e.target.value})}
          />
        </div>

        <div className="form-group">
          <label><CreditCard size={14} style={{marginRight: 6}}/> CPF ou Documento</label>
          <input 
            type="text" 
            placeholder="000.000.000-00"
            required
            value={formData.cpf}
            onChange={(e) => setFormData({...formData, cpf: e.target.value})}
          />
        </div>

        <label>Selecione o Serviço</label>
        <div className="services-grid">
          <div 
            className={`service-card ${formData.service === 'eye_exam' ? 'active' : ''}`}
            onClick={() => setFormData({...formData, service: 'eye_exam', timeSlot: ''})}
          >
            <div className="icon"><Eye size={24} /></div>
            <h3>Exame de Vista</h3>
            <p style={{fontSize: '0.8rem', color: '#94a3b8'}}>Check-up completo</p>
          </div>
          <div 
            className={`service-card ${formData.service === 'haircut' ? 'active' : ''}`}
            onClick={() => setFormData({...formData, service: 'haircut', timeSlot: ''})}
          >
            <div className="icon"><Scissors size={24} /></div>
            <h3>Corte de Cabelo</h3>
            <p style={{fontSize: '0.8rem', color: '#94a3b8'}}>Masculino e Feminino</p>
          </div>
        </div>

        <label>Escolha um Horário Disponível</label>
        <div className="time-slots">
          {slots.map((slot) => (
            <div 
              key={slot.time}
              className={`slot ${!slot.available ? 'unavailable' : ''} ${formData.timeSlot === slot.time ? 'selected' : ''}`}
              onClick={() => slot.available && setFormData({...formData, timeSlot: slot.time})}
            >
              {slot.time}
            </div>
          ))}
        </div>

        {error && <p style={{color: '#f87171', marginTop: 20, textAlign: 'center'}}>{error}</p>}

        <button 
          type="submit" 
          className="btn-submit"
          disabled={loading || !formData.timeSlot}
        >
          {loading ? 'Processando...' : 'Confirmar Agendamento'}
        </button>
      </form>
    </div>
  );
}

export default App;
