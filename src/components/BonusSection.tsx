import React from 'react';
import { Gift } from 'lucide-react';
import { BonusItem } from '../types';

const bonuses: BonusItem[] = [
  {
    n: 'BÔNUS 01',
    title: 'Propósito de 7 Dias pelos Filhos',
    desc: 'Um plano diário para interceder pelos seus filhos com direção e propósito.',
  },
  {
    n: 'BÔNUS 02',
    title: 'Plano de Oração para a Família',
    desc: 'Roteiro completo para fortalecer sua família na fé, dia após dia.',
  },
  {
    n: 'BÔNUS 03',
    title: 'Devocional em Família — 7 Dias',
    desc: 'Momentos guiados para aproximar seus filhos de Deus e uns dos outros.',
  },
];

export const BonusSection: React.FC = () => {
  return (
    <section
      id="bonus-section"
      className="py-20 md:py-28"
      style={{ background: 'linear-gradient(180deg,#ffffff 0%, #FFFBEA 100%)' }}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto reveal">
          <div
            className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold text-[#1a1a1a]"
            style={{ background: 'var(--gradient-gold)' }}
          >
            <Gift className="w-4 h-4" /> BÔNUS EXCLUSIVOS
          </div>
          <h2 className="mt-4 text-3xl sm:text-4xl md:text-5xl font-extrabold">
            Ao comprar hoje, você leva <span className="gradient-text-gold">3 bônus especiais</span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            Recursos extras para fortalecer a fé de toda a sua família — inclusos gratuitamente na sua compra.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {bonuses.map((bonus) => (
            <div
              key={bonus.n}
              className="reveal card-cream rounded-3xl p-7 relative overflow-hidden flex flex-col justify-between"
            >
              <div>
                <span
                  className="absolute top-4 right-4 text-[10px] font-black tracking-widest px-2.5 py-1 rounded-full text-[#1a1a1a]"
                  style={{ background: 'var(--gradient-gold)' }}
                >
                  INCLUSO
                </span>
                <div className="text-xs font-bold text-[#8a6a00]">{bonus.n}</div>
                <h3 className="mt-2 text-xl font-extrabold leading-tight">{bonus.title}</h3>
                <p className="mt-3 text-sm text-muted-foreground">{bonus.desc}</p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#f6c10e]/20 flex items-center justify-between">
                <span className="text-xs text-muted-foreground line-through">R$ 27,00</span>
                <span className="text-lg font-extrabold gradient-text-gold">Hoje GRÁTIS</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
