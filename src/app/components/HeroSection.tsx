import { useState } from 'react';
import { Calendar, MapPin, Clock } from 'lucide-react';
import { BookingModal } from './BookingModal';
import { DoctorBadge } from './DoctorBadge';
import draMariaSantis from '../../imports/WhatsApp_Image_2026-04-16_at_14.30.47_(1).jpeg';

export function HeroSection() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  return (
    <section className="relative min-h-screen pt-16 bg-gradient-to-br from-[#23575b] to-[#1a4246]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div className="space-y-6">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src={draMariaSantis}
                alt="Dra. Maria Santis"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute bottom-4 left-4">
                <DoctorBadge />
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20 shadow-lg" id="quem-somos">
              <h3 className="text-[#dfc558] mb-3">Quem somos nós</h3>
              <p className="text-white/90">
                Com mais de 15 anos de experiência clínica, a Dra. Maria Santis e sua equipa especializada dedicam-se a transformar sorrisos e restaurar a confiança dos nossos pacientes através de tratamentos dentários de excelência.
              </p>
            </div>
          </div>

          <div className="space-y-8 lg:pt-12">
            <div>
              <h1 className="text-4xl lg:text-5xl xl:text-6xl text-white mb-6">
                Implantamos mais do que dentes, criamos razões para sorrir
              </h1>
              <p className="text-xl text-white/80">
                Tecnologia avançada, cuidado humanizado e resultados que transformam vidas.
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20 shadow-2xl">
              <div className="space-y-6">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-green-400 animate-pulse" />
                  <span className="text-white">Aberto agora</span>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="text-[#dfc558] mt-1 flex-shrink-0" size={20} />
                  <div className="text-white/90">
                    <p>R. do Rio Pele 592</p>
                    <p className="text-sm text-white/70">4770-217 Joane</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="text-[#dfc558] mt-1 flex-shrink-0" size={20} />
                  <div className="text-white/90 text-sm">
                    <p>Seg-Sex: 9:00 - 19:00</p>
                    <p>Sábado: 9:00 - 13:00</p>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/20">
                  <div className="flex items-center gap-3 mb-4">
                    <Calendar className="text-[#dfc558]" size={20} />
                    <span className="text-white">Agende a sua consulta</span>
                  </div>

                  <button
                    onClick={() => setIsBookingOpen(true)}
                    className="w-full bg-[#dfc558] hover:bg-[#d4b84d] text-[#23575b] py-4 rounded-xl transition-all transform hover:scale-105 shadow-lg"
                  >
                    Preencher Formulário de Marcação
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <BookingModal isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} />
    </section>
  );
}
