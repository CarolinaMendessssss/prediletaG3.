import { useState } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

const testimonials = [
  {
    name: 'Ana Costa',
    photo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop',
    text: 'A equipa da Clínica Predileta mudou completamente a minha vida. Recuperei a confiança para sorrir graças aos implantes dentários. Profissionalismo e cuidado excepcionais!',
    rating: 5,
    treatment: 'Implantologia'
  },
  {
    name: 'João Silva',
    photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop',
    text: 'Excelente experiência do início ao fim. O tratamento ortodôntico foi indolor e os resultados superaram todas as minhas expectativas. Recomendo vivamente!',
    rating: 5,
    treatment: 'Ortodontia'
  },
  {
    name: 'Maria Santos',
    photo: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop',
    text: 'Toda a família é acompanhada pela Dra. Maria. O ambiente é acolhedor e a equipa é sempre atenciosa. Sentimos que estamos em boas mãos.',
    rating: 5,
    treatment: 'Clínica Geral'
  }
];

export function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  const prev = () => setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="py-20 bg-[#23575b]" id="testemunhos">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl text-white mb-4">
            O que dizem os nossos pacientes
          </h2>
          <p className="text-xl text-white/80">
            Histórias reais de transformação e satisfação
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 lg:p-12 border border-white/20 shadow-2xl">
            <div className="flex flex-col items-center text-center">
              <Quote className="text-[#dfc558] mb-6" size={48} />

              <div className="mb-6">
                <ImageWithFallback
                  src={testimonials[currentIndex].photo}
                  alt={testimonials[currentIndex].name}
                  className="w-24 h-24 rounded-full object-cover border-4 border-[#dfc558] mx-auto mb-4"
                />
                <h3 className="text-2xl text-white mb-1">{testimonials[currentIndex].name}</h3>
                <p className="text-[#dfc558] text-sm">{testimonials[currentIndex].treatment}</p>
              </div>

              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={24}
                    className="fill-[#dfc558] text-[#dfc558]"
                  />
                ))}
              </div>

              <p className="text-xl text-white/90 mb-8 italic leading-relaxed">
                "{testimonials[currentIndex].text}"
              </p>

              <div className="flex gap-4">
                <button
                  onClick={prev}
                  className="p-3 bg-white/10 hover:bg-white/20 rounded-full transition-colors border border-white/20"
                >
                  <ChevronLeft className="text-white" size={24} />
                </button>
                <button
                  onClick={next}
                  className="p-3 bg-white/10 hover:bg-white/20 rounded-full transition-colors border border-white/20"
                >
                  <ChevronRight className="text-white" size={24} />
                </button>
              </div>

              <div className="flex gap-2 mt-6">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`w-2 h-2 rounded-full transition-all ${
                      index === currentIndex ? 'bg-[#dfc558] w-8' : 'bg-white/40'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
