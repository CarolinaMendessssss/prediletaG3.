import * as Accordion from '@radix-ui/react-accordion';
import { Plus, Minus } from 'lucide-react';
import { useState } from 'react';

const faqs = [
  {
    question: 'Quanto tempo demora um tratamento de implante dentário?',
    answer: 'O tempo de tratamento varia entre 3 a 6 meses, dependendo do caso específico. Após a colocação do implante, é necessário um período de cicatrização (osseointegração) antes da colocação da coroa definitiva. Na consulta inicial, elaboramos um plano personalizado com prazos específicos.'
  },
  {
    question: 'Como funciona a primeira consulta?',
    answer: 'A primeira consulta inclui uma avaliação completa da sua saúde oral, diagnóstico, discussão das suas necessidades e apresentação de um plano de tratamento personalizado. É também o momento ideal para esclarecer todas as suas dúvidas sem qualquer compromisso.'
  },
  {
    question: 'Quais são as opções de pagamento disponíveis?',
    answer: 'Oferecemos várias opções de pagamento para tornar o tratamento mais acessível: pagamento integral com desconto, pagamento faseado ao longo do tratamento, e planos de financiamento personalizados. Aceite dinheiro, multibanco, cartão de crédito e transferência bancária.'
  },
  {
    question: 'O tratamento ortodôntico é doloroso?',
    answer: 'O tratamento ortodôntico moderno é muito mais confortável do que antigamente. Pode sentir algum desconforto nos primeiros dias após cada ajuste, mas é facilmente controlável. Utilizamos tecnologias avançadas, incluindo aparelhos invisíveis, para maximizar o seu conforto.'
  },
  {
    question: 'Com que frequência devo fazer check-ups dentários?',
    answer: 'Recomendamos check-ups e limpezas profissionais a cada 6 meses para manter a saúde oral ideal. Para pacientes com necessidades especiais ou tratamentos em curso, a frequência pode ser ajustada conforme necessário.'
  }
];

export function FAQSection() {
  const [openItems, setOpenItems] = useState<string[]>([]);

  return (
    <section className="py-20 bg-white" id="faq">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl text-[#23575b] mb-4">
            Perguntas Frequentes
          </h2>
          <p className="text-xl text-gray-600">
            Esclarecemos as suas dúvidas mais comuns
          </p>
        </div>

        <Accordion.Root
          type="multiple"
          value={openItems}
          onValueChange={setOpenItems}
          className="space-y-4"
        >
          {faqs.map((faq, index) => (
            <Accordion.Item
              key={index}
              value={`item-${index}`}
              className="bg-gray-50 rounded-xl overflow-hidden border border-gray-200 hover:border-[#dfc558] transition-colors"
            >
              <Accordion.Header>
                <Accordion.Trigger className="w-full px-6 py-5 flex justify-between items-center gap-4 text-left group">
                  <span className="text-lg text-[#23575b] group-hover:text-[#1a4246]">
                    {faq.question}
                  </span>
                  {openItems.includes(`item-${index}`) ? (
                    <Minus className="text-[#dfc558] flex-shrink-0" size={24} />
                  ) : (
                    <Plus className="text-[#23575b] flex-shrink-0" size={24} />
                  )}
                </Accordion.Trigger>
              </Accordion.Header>
              <Accordion.Content className="px-6 pb-5 text-gray-600 leading-relaxed">
                {faq.answer}
              </Accordion.Content>
            </Accordion.Item>
          ))}
        </Accordion.Root>
      </div>
    </section>
  );
}
