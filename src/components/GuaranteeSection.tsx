import React from 'react';
import { ShieldCheck } from 'lucide-react';

export const GuaranteeSection: React.FC = () => {
  return (
    <section id="garantia-section" className="py-16">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <div className="reveal card-cream rounded-3xl p-8 md:p-12 grid grid-cols-1 md:grid-cols-[auto_1fr] gap-8 items-center">
          <div
            className="grid place-items-center h-24 w-24 rounded-full mx-auto md:mx-0 shrink-0"
            style={{ background: 'var(--gradient-gold)' }}
          >
            <ShieldCheck className="w-12 h-12 text-[#1a1a1a]" />
          </div>
          <div className="text-center md:text-left">
            <div className="text-xs font-bold text-[#8a6a00] tracking-widest uppercase">
              GARANTIA INCONDICIONAL
            </div>
            <h3 className="mt-2 text-2xl md:text-3xl font-extrabold">
              7 dias para experimentar sem riscos
            </h3>
            <p className="mt-3 text-muted-foreground">
              Se por qualquer motivo você não gostar do material, é só nos enviar um e-mail em até 7 dias e devolvemos 100% do seu investimento. Sem perguntas, sem burocracia.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
