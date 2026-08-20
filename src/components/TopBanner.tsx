import React, { useState, useEffect } from 'react';
import { Clock } from 'lucide-react';

interface CountdownTimerProps {
  seconds: number;
}

const CountdownTimer: React.FC<CountdownTimerProps> = ({ seconds }) => {
  const [[minutes, secs], setTime] = useState<[number, number]>([
    Math.floor(seconds / 60),
    seconds % 60,
  ]);

  useEffect(() => {
    let current = seconds;
    setTime([Math.floor(current / 60), current % 60]);

    const timer = setInterval(() => {
      --current;
      if (current < 0) {
        setTime([0, 0]);
        clearInterval(timer);
      } else {
        setTime([Math.floor(current / 60), current % 60]);
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [seconds]);

  const pad = (n: number) => n.toString().padStart(2, '0');

  return (
    <span className="tabular-nums tracking-widest font-extrabold">
      {pad(minutes)}:{pad(secs)}
    </span>
  );
};

export const TopBanner: React.FC = () => {
  return (
    <header
      id="top-urgent-banner"
      className="w-full text-center text-xs sm:text-sm font-semibold py-2.5 px-4"
      style={{ background: 'var(--gradient-gold)' }}
    >
      <span className="inline-flex items-center gap-2 sm:gap-3 text-[#1a1a1a] flex-wrap justify-center font-bold">
        <Clock className="w-3.5 h-3.5" /> OFERTA ACABA EM <CountdownTimer seconds={840} />
      </span>
    </header>
  );
};
