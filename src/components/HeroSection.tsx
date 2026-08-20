import React, { useEffect } from 'react';
import { Sparkles, ShieldCheck, CircleCheck, Lock, Download } from 'lucide-react';
import { CtaButton } from './CtaButton';

export const HeroSection: React.FC = () => {
  useEffect(() => {
    const resizeVideo = () => {
      const el = document.querySelector('lt-v2');
      if (!el || !el.shadowRoot) return;
      const iframe = el.shadowRoot.querySelector('iframe');
      if (iframe) {
        iframe.style.width = '100%';
        iframe.style.height = '100%';
        iframe.style.aspectRatio = '9 / 16';
      }
    };
    resizeVideo();
    const interval = setInterval(resizeVideo, 400);
    const timeout = setTimeout(() => clearInterval(interval), 5000);
    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, []);

  const features = [
    'Mais de 200 atividades bíblicas prontas para imprimir',
    'Histórias, jogos, colorir, caça-palavras e muito mais',
    'Acesso vitalício com atualizações gratuitas',
    'Ideal para pais, professores e líderes infantis',
  ];

  return (
    <section id="hero-section" className="relative overflow-hidden">
      <div
        className="absolute inset-0 -z-10 opacity-60 pointer-events-none"
        style={{ background: 'radial-gradient(80% 60% at 50% 0%, #FFF1C7 0%, #ffffff 60%)' }}
      />
      <div className="mx-auto max-w-7xl px-5 sm:px-8 pt-5 md:pt-10 pb-10 md:pb-16">
        <div className="mx-auto max-w-3xl text-center">
          <div className="reveal">
            <div className="inline-flex items-center gap-2 rounded-full bg-cream px-4 py-1.5 text-xs sm:text-sm font-semibold text-[#8a6a00] border border-[#f6c10e]/30">
              <Sparkles className="w-4 h-4 text-[#f6c10e]" /> Material Digital Cristão para Crianças
            </div>
            <h1 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-[1.08] tracking-tight">
              ensine a <span className="gradient-text-gold">Palavra de Deus</span> de forma divertida.
            </h1>
            <p className="mt-3 text-sm sm:text-base text-muted-foreground max-w-xl mx-auto">
              Um material completo, divertido e criado por especialistas para transformar o momento de aprendizado bíblico em uma experiência inesquecível — para crianças de 5 a 10 anos.
            </p>
          </div>

          {/* VSL Video */}
          <div className="reveal mt-4 flex justify-center px-4">
            <div className="vsl-wrapper relative bg-black">
              <div
                className="absolute inset-0 h-full w-full"
                dangerouslySetInnerHTML={{
                  __html:
                    '<lt-v2 v="5a2f1915-2de6-4efa-8bc8-2bbec943a52b" ar="9:16" cs="blur" io="18" ps="xlarge" pc="bfcc0f" ct="[[]]"></lt-v2>',
                }}
              />
            </div>
          </div>

          {/* CTA & Guarantee */}
          <div className="reveal mt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <CtaButton>COMPRAR AGORA</CtaButton>
            <div className="flex items-center gap-2 text-xs sm:text-sm text-muted-foreground">
              <ShieldCheck className="w-4 h-4 text-[#f6c10e]" /> 7 dias de garantia
            </div>
          </div>

          {/* Bullet points */}
          <ul className="reveal mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-2xl mx-auto text-left">
            {features.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <span
                  className="mt-0.5 inline-flex h-5 w-5 sm:h-6 sm:w-6 shrink-0 items-center justify-center rounded-full"
                  style={{ background: 'var(--gradient-gold)' }}
                >
                  <CircleCheck className="w-3 h-3 sm:w-4 sm:h-4 text-[#1a1a1a]" />
                </span>
                <span className="text-sm sm:text-[15px]">{item}</span>
              </li>
            ))}
          </ul>

          {/* Trust badges */}
          <div className="reveal mt-4 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-xs sm:text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-2">
              <Lock className="w-3.5 h-3.5" /> Compra 100% Segura
            </span>
            <span className="inline-flex items-center gap-2">
              <Download className="w-3.5 h-3.5" /> Acesso Imediato
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="flex text-[#f6c10e]">★★★★★</span> 4,9/5 (3.000+ famílias)
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
