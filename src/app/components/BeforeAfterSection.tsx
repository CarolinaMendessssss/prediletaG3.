import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import ortodontiaAntes from '../../imports/ortodontia-antes.png';
import ortodontiaDepois from '../../imports/ortodontia-depois.png';
import implantologiaAntes from '../../imports/implantologia-antes.png';
import implantologiaDepois from '../../imports/implantologia-depois.png';
import clinicaGeralAntes from '../../imports/clinica-geral-antes.png';
import clinicaGeralDepois from '../../imports/clinica-geral-depois.png';

const transformations = [
  {
    title: 'Clínica Geral',
    description: 'Tratamentos preventivos e estéticos',
    before: ortodontiaAntes,
    after: ortodontiaDepois
  },
  {
    title: 'Implantologia',
    description: 'Reabilitação completa com implantes dentários',
    before: implantologiaAntes,
    after: implantologiaDepois
  },
  {
    title: 'Ortodontia',
    description: 'Correção do alinhamento dentário com aparelhos',
    before: clinicaGeralAntes,
    after: clinicaGeralDepois
  }
];

function BeforeAfterCard({ transformation }: { transformation: typeof transformations[0] }) {
  const [sliderPosition, setSliderPosition] = useState(50);

  return (
    <div className="group">
      <div className="relative overflow-hidden rounded-xl border-[3px] border-[#dfc558] shadow-lg transition-all duration-300 group-hover:shadow-2xl">
        <div className="relative aspect-[4/3]">
          <div className="absolute inset-0">
            <img
              src={transformation.after}
              alt="Depois"
              className="w-full h-full object-cover"
            />
          </div>

          <div
            className="absolute inset-0 overflow-hidden"
            style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
          >
            <img
              src={transformation.before}
              alt="Antes"
              className="w-full h-full object-cover"
            />
          </div>

          <input
            type="range"
            min="0"
            max="100"
            value={sliderPosition}
            onChange={(e) => setSliderPosition(Number(e.target.value))}
            className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-10"
          />

          <div
            className="absolute top-0 bottom-0 w-1 bg-[#dfc558] pointer-events-none"
            style={{ left: `${sliderPosition}%` }}
          >
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-[#dfc558] rounded-full flex items-center justify-center shadow-lg">
              <ChevronLeft className="text-[#23575b]" size={14} />
              <ChevronRight className="text-[#23575b]" size={14} />
            </div>
          </div>

          <div className="absolute top-3 left-3 bg-black/60 text-white px-2 py-1 rounded-lg text-xs">
            Antes
          </div>
          <div className="absolute top-3 right-3 bg-black/60 text-white px-2 py-1 rounded-lg text-xs">
            Depois
          </div>
        </div>
      </div>

      <div className="mt-6">
        <h3 className="text-2xl text-[#23575b] mb-3">{transformation.title}</h3>
        <p className="text-gray-600">{transformation.description}</p>
      </div>
    </div>
  );
}

export function BeforeAfterSection() {
  return (
    <section className="py-20 bg-gray-50" id="transformacoes">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl text-[#23575b] mb-4">
            Transformações Reais
          </h2>
          <p className="text-xl text-gray-600">
            Veja os resultados que mudaram vidas
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {transformations.map((transformation, index) => (
            <BeforeAfterCard key={index} transformation={transformation} />
          ))}
        </div>
      </div>
    </section>
  );
}
