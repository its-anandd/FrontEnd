'use client';
import { useBentoAccordion } from '../hooks/useBentoAccordion';
import {
  CogIcon,
  CubeIcon,
  LinkIcon,
  ChartPieIcon,
  ArrowPathIcon,
  ChevronDownIcon,
} from './icons';

type IconType = React.ComponentType<{ className?: string }>;

interface Feature {
  id: number;
  title: string;
  description: string;
  Icon: IconType;
  gridClass: string;
  accentColor: string;
}

const FEATURES: Feature[] = [
  {
    id: 0,
    title: 'Automation Engine',
    description:
      'Build complex automation workflows visually. Our drag-and-drop engine handles dependencies, retries, and error recovery automatically.',
    Icon: CogIcon,
    gridClass: 'md:col-span-2 md:row-span-1',
    accentColor: '#FFC801',
  },
  {
    id: 1,
    title: '3D Data Modeling',
    description:
      'Visualize your data pipelines in immersive 3D. Identify bottlenecks and optimize flow with spatial clarity.',
    Icon: CubeIcon,
    gridClass: 'md:col-span-1 md:row-span-2',
    accentColor: '#FF9932',
  },
  {
    id: 2,
    title: 'Integration Hub',
    description:
      '150+ pre-built connectors for every major data source. REST, GraphQL, WebSockets — we speak every protocol.',
    Icon: LinkIcon,
    gridClass: 'md:col-span-1 md:row-span-1',
    accentColor: '#FFC801',
  },
  {
    id: 3,
    title: 'Analytics Dashboard',
    description:
      'Real-time metrics, historical trends, and predictive analytics. Know your pipeline health before issues surface.',
    Icon: ChartPieIcon,
    gridClass: 'md:col-span-1 md:row-span-1',
    accentColor: '#FF9932',
  },
  {
    id: 4,
    title: 'Pipeline Orchestration',
    description:
      'Schedule, trigger, and coordinate complex multi-step pipelines with millisecond precision.',
    Icon: ArrowPathIcon,
    gridClass: 'md:col-span-2 md:row-span-1',
    accentColor: '#FFC801',
  },
];

export default function Features() {
  const { activeIndex, isMobile, handleDesktopHover, toggleAccordion } =
    useBentoAccordion(FEATURES.length);

  return (
    <section
      id="features"
      aria-labelledby="features-heading"
      className="py-24 bg-arctic"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2
          id="features-heading"
          className="font-jetbrains text-4xl md:text-5xl text-nocturnal text-center mb-4"
        >
          Powerful Features Built to Scale
        </h2>
        <p className="font-inter text-nocturnal/70 text-center mb-16 max-w-2xl mx-auto">
          Every feature is engineered for maximum efficiency and developer joy.
        </p>

        {/* Desktop Bento Grid */}
        <div className="hidden md:grid grid-cols-3 grid-rows-2 gap-4 auto-rows-[280px]">
          {FEATURES.map((feature) => (
            <article
              key={feature.id}
              onMouseEnter={() => handleDesktopHover(feature.id)}
              onMouseLeave={() => handleDesktopHover(null)}
              className={`${feature.gridClass} rounded-2xl p-8 bg-noir overflow-hidden cursor-pointer border border-mint/10 transition-all duration-150 ease-out hover:-translate-y-1 hover:shadow-2xl relative group`}
              style={{
                backgroundImage: `radial-gradient(circle at 30% 30%, ${feature.accentColor}15, transparent 70%)`,
              }}
            >
              <div className="relative z-10 h-full flex flex-col">
                <feature.Icon
                  className="w-12 h-12 mb-6"
                  style={{ color: feature.accentColor }}
                />
                <h3 className="font-jetbrains text-xl text-arctic mb-3">
                  {feature.title}
                </h3>
                <p className="font-inter text-arctic/70 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Mobile Accordion */}
        <div className="md:hidden flex flex-col gap-2">
          {FEATURES.map((feature) => {
            const isOpen = activeIndex === feature.id;
            return (
              <article
                key={feature.id}
                className="rounded-xl border border-mint/20 bg-noir overflow-hidden"
              >
                <button
                  onClick={() => toggleAccordion(feature.id)}
                  aria-expanded={isOpen}
                  aria-controls={`accordion-panel-${feature.id}`}
                  className="w-full px-6 py-4 flex items-center justify-between transition-colors duration-150 hover:bg-nocturnal/50"
                  style={{
                    backgroundColor: isOpen ? `${feature.accentColor}10` : 'transparent',
                  }}
                >
                  <div className="flex items-center gap-3 text-left">
                    <feature.Icon
                      className="w-6 h-6 flex-shrink-0"
                      style={{ color: feature.accentColor }}
                    />
                    <h3 className="font-jetbrains text-arctic">{feature.title}</h3>
                  </div>
                  <span
                    className="text-arctic flex-shrink-0 transition-transform duration-300 ease-in-out"
                    style={{
                      transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                    }}
                  >
                    <ChevronDownIcon className="w-5 h-5" />
                  </span>
                </button>

                <div
                  id={`accordion-panel-${feature.id}`}
                  role="region"
                  aria-labelledby={`accordion-btn-${feature.id}`}
                  className="overflow-hidden transition-all duration-300 ease-in-out"
                  style={{
                    maxHeight: isOpen ? '300px' : '0px',
                  }}
                >
                  <div className="px-6 py-4 bg-nocturnal/30 border-t border-mint/10">
                    <p className="font-inter text-arctic/80 text-sm">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
