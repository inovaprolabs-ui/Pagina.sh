import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FaqItem } from '../types';
import { CtaButton } from './CtaButton';

const faqs: FaqItem[] = [
  {
    q: 'Como eu recebo o material após a compra?',
    a: 'Assim que o pagamento for confirmado, você recebe o acesso imediato por e-mail com o link para baixar todos os arquivos em PDF.',
  },
  {
    q: 'O acesso é realmente vitalício?',
    a: 'Sim! Uma única compra e você tem acesso para sempre, incluindo todas as atualizações futuras sem custo adicional.',
  },
  {
    q: 'Existe garantia?',
    a: 'Sim. Você tem 7 dias para avaliar o material. Se não gostar, basta nos enviar um e-mail e devolvemos 100% do valor pago.',
  },
  {
    q: 'Posso acessar pelo celular?',
    a: 'Sim. O material é 100% compatível com celular, tablet e computador. Você pode visualizar ou imprimir de onde estiver.',
  },
  {
    q: 'Preciso instalar algum programa?',
    a: 'Não. Todo o material é entregue em PDF, que abre em qualquer dispositivo, sem instalação de nada.',
  },
  {
    q: 'Para qual idade é indicado?',
    a: 'O Teologia Kids foi cuidadosamente pensado para crianças entre 5 e 10 anos, com linguagem e atividades adequadas para essa faixa etária.',
  },
];

export const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section
      id="faq-section"
      className="py-20 md:py-28"
      style={{ background: 'linear-gradient(180deg,#FFFDF5 0%, #ffffff 100%)' }}
    >
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto reveal">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold">Perguntas frequentes</h2>
          <p className="mt-4 text-muted-foreground">
            Tire suas dúvidas antes de garantir seu acesso.
          </p>
        </div>

        <div className="mt-10 space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={faq.q} className="reveal card-cream rounded-2xl overflow-hidden">
                <button
                  type="button"
                  onClick={() => toggleFaq(idx)}
                  className="w-full flex items-center justify-between gap-4 p-5 text-left cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <span className="font-bold text-[15px] sm:text-base">{faq.q}</span>
                  <ChevronDown
                    className={`w-5 h-5 shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <div
                  className="grid transition-all duration-300 ease-out"
                  style={{ gridTemplateRows: isOpen ? '1fr' : '0fr' }}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 pb-5 text-sm text-muted-foreground">{faq.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-12 text-center reveal">
          <CtaButton>COMPRAR AGORA</CtaButton>
        </div>
      </div>
    </section>
  );
};
