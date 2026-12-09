import React from 'react';

const PARTICLES = [
  { top: '12%', left: '18%', size: 3, delay: '0s' },
  { top: '28%', left: '78%', size: 4, delay: '1.2s' },
  { top: '46%', left: '10%', size: 3, delay: '2.1s' },
  { top: '64%', left: '86%', size: 3, delay: '0.8s' },
  { top: '79%', left: '24%', size: 4, delay: '1.6s' },
  { top: '88%', left: '65%', size: 3, delay: '2.6s' },
];

export const AmbientBackground: React.FC = () => {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* Base grid */}
      <div className="bg-cyber-grid absolute inset-0 opacity-80" />

      {/* Ambient radial lighting */}
      <div className="absolute -left-40 -top-40 h-[520px] w-[520px] rounded-full bg-blue-600/15 blur-[140px] dark:bg-blue-600/20" />
      <div className="absolute right-[-10%] top-[18%] h-[460px] w-[460px] rounded-full bg-cyan-500/10 blur-[140px] dark:bg-cyan-500/15" />
      <div className="absolute bottom-[-12%] left-[30%] h-[500px] w-[500px] rounded-full bg-violet-600/10 blur-[150px] dark:bg-violet-600/20" />

      {/* Subtle floating nodes */}
      {PARTICLES.map((p, idx) => (
        <span
          key={idx}
          className="absolute animate-pulse rounded-full bg-cyan-400/50 dark:bg-cyan-300/60"
          style={{
            top: p.top,
            left: p.left,
            width: `${p.size}px`,
            height: `${p.size}px`,
            animationDelay: p.delay,
            animationDuration: '4.5s',
          }}
        />
      ))}
    </div>
  );
};
