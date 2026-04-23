import { ImageWithFallback } from './figma/ImageWithFallback';

const specialties = [
  {
    title: 'Ortodontia',
    description: 'Correção do sorriso com tecnologia invisível e convencional.',
    image: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=600&h=400&fit=crop'
  },
  {
    title: 'Implantologia',
    description: 'Reabilitação oral avançada para devolver a sua autoconfiança.',
    image: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=600&h=400&fit=crop'
  },
  {
    title: 'Clínica Geral',
    description: 'Cuidados preventivos e manutenção da saúde oral familiar.',
    image: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=600&h=400&fit=crop'
  }
];

export function SpecialtiesSection() {
  return (
    <section className="py-20 bg-white" id="especialidades">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl text-[#23575b] mb-4">
            Excelência em cada Especialidade
          </h2>
          <p className="text-xl text-gray-600">
            Tratamentos especializados com tecnologia de ponta
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {specialties.map((specialty, index) => (
            <div
              key={index}
              className="group cursor-pointer"
            >
              <div className="relative overflow-hidden rounded-xl border-[3px] border-[#dfc558] shadow-lg transition-all duration-300 group-hover:shadow-2xl group-hover:scale-105">
                <ImageWithFallback
                  src={specialty.image}
                  alt={specialty.title}
                  className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#23575b]/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              <div className="mt-6">
                <h3 className="text-2xl text-[#23575b] mb-3">{specialty.title}</h3>
                <p className="text-gray-600">{specialty.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
