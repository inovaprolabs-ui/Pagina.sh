import React from 'react';
import { MetricItem } from '../types';

const socialProofImages = [
  '/assets/prova-social-1.jpeg',
  '/assets/prova-social-2.jpeg',
  '/assets/prova-social-3.jpeg',
  '/assets/prova-social-4.jpeg',
  '/assets/prova-social-5.jpeg',
  '/assets/prova-social-6.jpeg',
  '/assets/prova-social-7.jpeg',
];

const metrics: MetricItem[] = [
  { n: '3.000+', l: 'Famílias atendidas' },
  { n: '4.800+', l: 'Downloads realizados' },
  { n: '97%', l: 'De satisfação' },
];

export const TestimonialsSection: React.FC = () => {
  return (
    <section id="depoimentos" className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto reveal">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold">
            Famílias que já foram <span className="gradient-text-gold">transformadas</span>
          </h2>
          <div className="mt-6 inline-flex items-center gap-2 text-lg font-bold">
            <span className="text-[#f6c10e] tracking-widest">★★★★★</span>
            <span>4,9/5</span>
          </div>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto">
            {metrics.map((item) => (
              <div key={item.l} className="rounded-2xl card-cream p-5">
                <div className="text-2xl font-extrabold gradient-text-gold">{item.n}</div>
                <div className="text-xs text-muted-foreground mt-1">{item.l}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 max-w-2xl mx-auto">
          {socialProofImages.map((src, idx) => (
            <img
              key={src}
              src={src}
              alt={`Comentário de cliente no Instagram sobre o Teologia Kids ${idx + 1}`}
              loading="lazy"
              className="reveal w-full h-auto rounded-2xl border border-[#f6c10e]/20 shadow-[0_10px_30px_-18px_rgba(0,0,0,0.35)]"
            />
          ))}
        </div>
      </div>
    </section>
  );
};
