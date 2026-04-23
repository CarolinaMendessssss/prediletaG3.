import { X, Calendar, User, Phone, MessageSquare } from 'lucide-react';
import { useState } from 'react';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function BookingModal({ isOpen, onClose }: BookingModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    date: '',
    time: '',
    reason: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Obrigado pelo seu pedido! Entraremos em contacto brevemente para confirmar a sua consulta.');
    onClose();
    setFormData({ name: '', phone: '', date: '', time: '', reason: '' });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="bg-[#23575b] text-white p-6 rounded-t-2xl flex justify-between items-center">
          <h2 className="text-2xl">Marcar Consulta</h2>
          <button
            onClick={onClose}
            className="text-white/80 hover:text-white transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div>
            <label className="flex items-center gap-2 text-[#23575b] mb-2">
              <User size={18} />
              Nome Completo
            </label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#23575b] focus:border-transparent outline-none transition-all"
              placeholder="O seu nome"
            />
          </div>

          <div>
            <label className="flex items-center gap-2 text-[#23575b] mb-2">
              <Phone size={18} />
              Telefone
            </label>
            <input
              type="tel"
              required
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#23575b] focus:border-transparent outline-none transition-all"
              placeholder="910 000 000"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="flex items-center gap-2 text-[#23575b] mb-2">
                <Calendar size={18} />
                Data
              </label>
              <input
                type="date"
                required
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#23575b] focus:border-transparent outline-none transition-all"
              />
            </div>

            <div>
              <label className="text-[#23575b] mb-2 block">Horário</label>
              <select
                required
                value={formData.time}
                onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#23575b] focus:border-transparent outline-none transition-all"
              >
                <option value="">Selecione</option>
                <option value="09:00">09:00</option>
                <option value="10:00">10:00</option>
                <option value="11:00">11:00</option>
                <option value="14:00">14:00</option>
                <option value="15:00">15:00</option>
                <option value="16:00">16:00</option>
                <option value="17:00">17:00</option>
              </select>
            </div>
          </div>

          <div>
            <label className="flex items-center gap-2 text-[#23575b] mb-2">
              <MessageSquare size={18} />
              Motivo da Consulta
            </label>
            <textarea
              required
              value={formData.reason}
              onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
              rows={4}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#23575b] focus:border-transparent outline-none transition-all resize-none"
              placeholder="Descreva brevemente o motivo da sua consulta..."
            />
          </div>

          <button
            type="submit"
            className="w-full bg-[#dfc558] hover:bg-[#d4b84d] text-[#23575b] py-4 rounded-xl transition-all transform hover:scale-105 shadow-lg"
          >
            Confirmar Marcação
          </button>
        </form>
      </div>
    </div>
  );
}
