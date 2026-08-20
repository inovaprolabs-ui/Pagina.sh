import React from 'react';
import { Award, CircleCheck, Lock, ShieldCheck, Download } from 'lucide-react';
import { CtaButton, CHECKOUT_URL } from './CtaButton';

const includedFeatures = [
  'Acesso imediato ao material completo',
  'Todos os 3 bônus exclusivos (valor de R$ 81 de graça)',
  'Download em PDF de alta qualidade',
  'Acesso vitalício + atualizações grátis',
  'Compatível com celular, tablet e computador',
  'Garantia incondicional de 7 dias',
];

export const OfferSection: React.FC = () => {
  return (
    <section id="oferta-section" className="py-20 md:py-28">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <div className="text-center reveal">
          <div className="inline-flex items-center gap-2 rounded-full bg-cream px-4 py-1.5 text-xs font-semibold text-[#8a6a00] border border-[#f6c10e]/30">
            <Award className="w-4 h-4 text-[#f6c10e]" /> OFERTA ESPECIAL
          </div>
          <h2 className="mt-4 text-3xl sm:text-4xl md:text-5xl font-extrabold">
            Garanta seu acesso agora
          </h2>
          <p className="mt-3 text-muted-foreground">
            Pagamento único. Sem mensalidades. Sem pegadinhas.
          </p>
        </div>

        <div
          id="oferta"
          className="mt-10 reveal relative rounded-[2rem] p-[2px] scroll-mt-24"
          style={{ background: 'var(--gradient-gold)' }}
        >
          <div className="rounded-[calc(2rem-2px)] bg-white p-8 md:p-12">
            <div className="text-center">
              <div className="text-sm text-muted-foreground">
                De <span className="line-through">R$ 97,00</span> por apenas
              </div>
              <div className="mt-2 flex items-baseline justify-center gap-2">
                <span className="text-2xl font-bold">R$</span>
                <span className="text-6xl md:text-7xl font-black gradient-text-gold leading-none">
                  10,90
                </span>
              </div>
              <div className="mt-2 text-sm text-muted-foreground">à vista • acesso vitalício</div>
            </div>

            <ul className="mt-8 space-y-3">
              {includedFeatures.map((feat) => (
                <li key={feat} className="flex items-start gap-3">
                  <CircleCheck className="w-5 h-5 shrink-0 mt-0.5 text-[#f6c10e]" />
                  <span className="text-[15px]">{feat}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-col items-center">
              <CtaButton checkout={true} href={CHECKOUT_URL} className="w-full sm:w-auto">
                COMPRAR AGORA
              </CtaButton>
              <div className="mt-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <Lock className="w-3.5 h-3.5" /> Pagamento 100% seguro
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5" /> 7 dias de garantia
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Download className="w-3.5 h-3.5" /> Acesso imediato
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
