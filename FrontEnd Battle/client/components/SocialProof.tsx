'use client';
import { useState } from 'react';
import { ChevronLeftIcon, ChevronRightIcon } from './icons';

interface Testimonial {
  id: number;
  quote: string;
  author: string;
  company: string;
  role: string;
  rating: number;
}

const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    quote:
      'NeuralFlow reduced our data pipeline maintenance by 87%. What used to take weeks now happens automatically.',
    author: 'Sarah Chen',
    company: 'DataStream Inc',
    role: 'Engineering Lead',
    rating: 5,
  },
  {
    id: 2,
    quote:
      'The visual workflow builder is intuitive, and the performance gains are incredible. Highly recommend.',
    author: 'Marcus Johnson',
    company: 'TechCore Systems',
    role: 'Principal Architect',
    rating: 5,
  },
  {
    id: 3,
    quote:
      'Enterprise support is exceptional. They helped us integrate with our legacy systems seamlessly.',
    author: 'Elena Rodriguez',
    company: 'Global Analytics Co',
    role: 'CTO',
    rating: 5,
  },
];

const STATS = [
  { number: '10M+', label: 'Pipelines Processed' },
  { number: '500+', label: 'Enterprise Customers' },
  { number: '99.99%', label: 'Uptime SLA' },
];

export default function SocialProof() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const current = TESTIMONIALS[currentIndex];

  return (
    <section
      id="social-proof"
      aria-labelledby="social-proof-heading"
      className="py-24 bg-arctic"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Stats Row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-20">
          {STATS.map((stat, i) => (
            <div key={i} className="text-center">
              <div className="font-jetbrains text-4xl md:text-5xl text-nocturnal mb-2">
                {stat.number}
              </div>
              <p className="font-inter text-nocturnal/70">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Testimonials Section */}
        <div className="border-t border-nocturnal/20 pt-20">
          <h2
            id="social-proof-heading"
            className="font-jetbrains text-3xl text-nocturnal text-center mb-16"
          >
            Trusted by Engineering Teams Worldwide
          </h2>

          {/* Carousel */}
          <div className="max-w-2xl mx-auto">
            {/* Star Rating */}
            <div className="flex justify-center gap-1 mb-6">
              {Array.from({ length: current.rating }).map((_, i) => (
                <span key={i} className="text-forsythia text-2xl">
                  ★
                </span>
              ))}
            </div>

            {/* Quote */}
            <blockquote className="font-inter text-xl text-nocturnal text-center mb-8 italic">
              "{current.quote}"
            </blockquote>

            {/* Author Info */}
            <div className="text-center mb-8">
              <p className="font-jetbrains text-lg text-nocturnal">{current.author}</p>
              <p className="font-inter text-sm text-nocturnal/60">
                {current.role} at {current.company}
              </p>
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-center gap-4">
              <button
                onClick={prevSlide}
                aria-label="Previous testimonial"
                className="p-2 rounded-lg border border-nocturnal/20 hover:bg-mint/10 transition-colors duration-150"
              >
                <ChevronLeftIcon className="w-5 h-5 text-nocturnal" />
              </button>

              <div className="flex gap-2">
                {TESTIMONIALS.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentIndex(i)}
                    aria-label={`Go to testimonial ${i + 1}`}
                    className={`w-2 h-2 rounded-full transition-all duration-150 ${
                      i === currentIndex ? 'bg-forsythia w-8' : 'bg-nocturnal/30'
                    }`}
                  />
                ))}
              </div>

              <button
                onClick={nextSlide}
                aria-label="Next testimonial"
                className="p-2 rounded-lg border border-nocturnal/20 hover:bg-mint/10 transition-colors duration-150"
              >
                <ChevronRightIcon className="w-5 h-5 text-nocturnal" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
