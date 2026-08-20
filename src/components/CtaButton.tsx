import React from 'react';

export const CHECKOUT_URL = 'https://pay.cakto.com.br/f89v5v7_1051863';

interface CtaButtonProps {
  children: React.ReactNode;
  className?: string;
  size?: 'md' | 'lg';
  checkout?: boolean;
  href?: string;
}

export const CtaButton: React.FC<CtaButtonProps> = ({
  children,
  className = '',
  size = 'lg',
  checkout = false,
  href = CHECKOUT_URL,
}) => {
  const scrollToOffer = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const target = document.getElementById('oferta');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const btnClasses = `btn-gold inline-flex items-center justify-center gap-2 rounded-full ${
    size === 'lg' ? 'px-8 py-4 text-base md:text-lg' : 'px-6 py-3 text-sm md:text-base'
  } font-bold tracking-tight ${className}`;

  if (checkout && href) {
    return (
      <a
        id="cta-checkout-button"
        href={href}
        className={btnClasses}
        rel="external nofollow noopener"
        data-checkout="true"
      >
        {children}
      </a>
    );
  }

  return (
    <a
      id="cta-scroll-button"
      href="#oferta"
      onClick={scrollToOffer}
      className={btnClasses}
    >
      {children}
    </a>
  );
};
