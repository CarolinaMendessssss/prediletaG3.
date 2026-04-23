import { MapPin, Phone, Mail, Facebook, Instagram, ExternalLink } from 'lucide-react';
import logo from '../../imports/logo-final.png';

export function Footer() {
  return (
    <footer className="bg-[#23575b] text-white" id="contactos">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12 mb-12">
          <div>
            <img src={logo} alt="Clínica Dentária Predileta" className="h-24 md:h-32 mb-6" />
            <p className="text-white/80 mb-6">
              Mais de 15 anos de excelência em saúde oral, transformando sorrisos e vidas com tecnologia avançada e cuidado humanizado.
            </p>
            <div className="flex gap-4">
              <a
                href="https://facebook.com/clinicadentariapredileta"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors"
              >
                <Facebook size={20} />
              </a>
              <a
                href="https://instagram.com/clinicadentariapredileta"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors"
              >
                <Instagram size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-xl mb-6 text-[#dfc558]">Contactos</h4>
            <div className="space-y-4">
              <a
                href="tel:910658115"
                className="flex items-start gap-3 text-white/80 hover:text-white transition-colors"
              >
                <Phone size={20} className="mt-1 flex-shrink-0" />
                <span>910 658 115</span>
              </a>
              <a
                href="mailto:geral@clinicadentariapredileta.pt"
                className="flex items-start gap-3 text-white/80 hover:text-white transition-colors"
              >
                <Mail size={20} className="mt-1 flex-shrink-0" />
                <span>geral@clinicadentariapredileta.pt</span>
              </a>
              <div className="flex items-start gap-3 text-white/80">
                <MapPin size={20} className="mt-1 flex-shrink-0" />
                <div>
                  <p>R. do Rio Pele 592</p>
                  <p>4770-217 Joane, Portugal</p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-xl mb-6 text-[#dfc558]">Horário</h4>
            <div className="space-y-2 text-white/80">
              <p>Segunda a Sexta: 9:00 - 19:00</p>
              <p>Sábado: 9:00 - 13:00</p>
              <p>Domingo: Fechado</p>
            </div>

            <div className="mt-6 p-4 bg-white/10 rounded-lg border border-white/20">
              <a
                href="https://maps.google.com/?q=R.+do+Rio+Pele+592+4770-217+Joane"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-[#dfc558] hover:text-[#d4b84d] transition-colors"
              >
                <MapPin size={18} />
                Ver no Google Maps
                <ExternalLink size={14} />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/20">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-white/60">
            <div>
              <p>NIPC: 123456789 | Nº Registo ERS: E123456/2024</p>
              <p className="mt-1">© 2026 Clínica Dentária Predileta. Todos os direitos reservados.</p>
            </div>
            <div className="flex flex-wrap gap-4">
              <a href="#" className="hover:text-white transition-colors">
                Política de Privacidade
              </a>
              <a href="#" className="hover:text-white transition-colors">
                Livro de Reclamações
              </a>
              <a href="#" className="hover:text-white transition-colors">
                Gestão de Cookies
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
