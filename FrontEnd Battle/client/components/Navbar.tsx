import { useEffect, useRef, useState } from 'react';
import { SearchIcon, XMarkIcon } from './icons';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = ['Features', 'Pricing', 'About', 'Blog'];

  return (
    <header
      ref={navRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-150 ease-out ${
        scrolled
          ? 'bg-noir/80 backdrop-blur-md border-b border-nocturnal/20'
          : 'bg-noir'
      }`}
    >
      <nav className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-forsythia rounded-lg flex items-center justify-center">
            <span className="text-noir font-jetbrains font-bold text-sm">N</span>
          </div>
          <span className="font-jetbrains text-xl font-bold text-arctic hidden sm:inline">
            NeuralFlow
          </span>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="font-inter text-sm text-mint hover:text-forsythia transition-colors duration-150"
            >
              {link}
            </a>
          ))}
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-4">
          <button
            className="hidden sm:flex p-2 hover:bg-nocturnal rounded-lg transition-colors duration-150"
            aria-label="Search"
          >
            <SearchIcon className="w-5 h-5 text-mint" />
          </button>

          <a href="#pricing" className="hidden sm:block btn-primary">
            Get Started
          </a>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 hover:bg-nocturnal rounded-lg transition-colors duration-150"
            aria-label="Toggle menu"
          >
            {mobileOpen ? (
              <XMarkIcon className="w-6 h-6 text-arctic" />
            ) : (
              <svg
                className="w-6 h-6 text-arctic"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            )}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-noir border-t border-nocturnal/20">
          <div className="px-4 py-4 space-y-4">
            {navLinks.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="block font-inter text-mint hover:text-forsythia transition-colors duration-150"
                onClick={() => setMobileOpen(false)}
              >
                {link}
              </a>
            ))}
            <a href="#pricing" className="block btn-primary text-center">
              Get Started
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
