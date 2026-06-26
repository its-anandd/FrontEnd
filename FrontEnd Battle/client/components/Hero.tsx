import { useEffect } from 'react';
import { ArrowTrendingUpIcon } from './icons';

export default function Hero() {
  useEffect(() => {
    const elements = document.querySelectorAll('[data-hero-animate]');
    elements.forEach((el, i) => {
      el.animate(
        [
          { opacity: '0', transform: 'translateY(24px)' },
          { opacity: '1', transform: 'translateY(0px)' },
        ],
        {
          duration: 380,
          delay: i * 55,
          easing: 'ease-out',
          fill: 'forwards',
        }
      );
    });
  }, []);

  const stats = [
    { label: '10M+ Pipelines Daily', icon: true },
    { label: '99.9% Uptime', icon: false },
    { label: '150+ Integrations', icon: false },
  ];

  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="pt-32 pb-20 min-h-screen bg-noir text-arctic relative overflow-hidden"
    >
      {/* Subtle background grid */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Main headline */}
        <h1
          id="hero-heading"
          data-hero-animate
          className="font-jetbrains text-5xl sm:text-6xl lg:text-7xl font-bold text-center mb-6 leading-tight"
        >
          Automate Everything.{' '}
          <span className="bg-gradient-to-r from-forsythia to-saffron bg-clip-text text-transparent">
            Orchestrate
          </span>{' '}
          the Future.
        </h1>

        {/* Sub-headline */}
        <p
          data-hero-animate
          className="font-inter text-lg sm:text-xl text-mint text-center max-w-2xl mx-auto mb-12"
        >
          NeuralFlow's AI engine processes 10M+ data pipelines daily with zero human
          intervention.
        </p>

        {/* CTA Buttons */}
        <div
          data-hero-animate
          className="flex flex-col sm:flex-row gap-4 justify-center mb-16"
        >
          <button className="btn-primary">Start Free Trial</button>
          <button className="btn-secondary">Watch Demo</button>
        </div>

        {/* Stats Bar */}
        <div
          data-hero-animate
          className="grid grid-cols-1 sm:grid-cols-3 gap-8 pt-12 border-t border-nocturnal/20"
        >
          {stats.map((stat, i) => (
            <div
              key={i}
              className="flex flex-col sm:flex-row items-center gap-3 justify-center sm:justify-start"
            >
              {stat.icon && (
                <ArrowTrendingUpIcon className="w-5 h-5 text-forsythia flex-shrink-0" />
              )}
              <span className="font-inter text-sm text-mint text-center sm:text-left">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
