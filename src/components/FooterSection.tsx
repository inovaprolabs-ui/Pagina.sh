import React from 'react';
import { Lock, ShieldCheck } from 'lucide-react';

export const FooterSection: React.FC = () => {
  return (
    <footer id="footer-section" className="border-t border-[#f6c10e]/20 bg-white">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          <div>
            <div className="font-extrabold text-xl tracking-tight">
              Teologia<span className="gradient-text-gold">Kids</span>
            </div>
            <p className="mt-3 text-sm text-muted-foreground max-w-xs">
              Material digital cristão premium para famílias, professores e igrejas que querem plantar sementes eternas.
            </p>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
            <a href="#" className="hover:text-[#f6c10e] transition-colors">
              Política de Privacidade
            </a>
            <a href="#" className="hover:text-[#f6c10e] transition-colors">
              Termos de Uso
            </a>
            <a
              href="mailto:suporte@teologiakids.com"
              className="hover:text-[#f6c10e] transition-colors"
            >
              Suporte
            </a>
          </div>

          <div className="flex md:justify-end gap-3 flex-wrap">
            <span className="inline-flex items-center gap-2 text-xs font-semibold rounded-full bg-cream border border-[#f6c10e]/20 px-3 py-2">
              <Lock className="w-4 h-4 text-[#f6c10e]" /> Compra Segura
            </span>
            <span className="inline-flex items-center gap-2 text-xs font-semibold rounded-full bg-cream border border-[#f6c10e]/20 px-3 py-2">
              <ShieldCheck className="w-4 h-4 text-[#f6c10e]" /> Pagamento Protegido
            </span>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-[#f6c10e]/15 text-xs text-muted-foreground text-center">
          © {new Date().getFullYear()} Teologia Kids. Todos os direitos reservados. Este site não é afiliado ao Facebook, Google ou qualquer outra plataforma.
        </div>
      </div>
    </footer>
  );
};
