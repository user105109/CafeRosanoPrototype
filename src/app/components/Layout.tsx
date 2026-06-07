import { Link, useLocation } from 'react-router';
import { Coffee, Menu, X, Globe, MessageCircle, Facebook, Instagram } from 'lucide-react';
import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Button } from './ui/button';

export function Layout({ children }: { children: React.ReactNode }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();
  const location = useLocation();

  const navItems = [
    { path: '/', label: t('nav.home') },
    { path: '/menu', label: t('nav.menu') },
    { path: '/about', label: t('nav.about') },
    { path: '/gallery', label: t('nav.gallery') },
    { path: '/reviews', label: t('nav.reviews') },
    { path: '/contact', label: t('nav.contact') },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-[var(--cream)] border-b border-[var(--espresso)]/10 backdrop-blur-sm">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group">
              <div className="w-12 h-12 bg-[var(--espresso)] rounded-full flex items-center justify-center group-hover:bg-[var(--terracotta)] transition-colors">
                <Coffee className="w-6 h-6 text-[var(--cream)]" />
              </div>
              <div className="hidden sm:block">
                <div className="heading-font text-xl text-[var(--espresso)]">Ala Grande Caffè</div>
                <div className="text-xs text-[var(--espresso)]/60">Caffè Rosanò</div>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-8">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`text-sm transition-colors ${
                    isActive(item.path)
                      ? 'text-[var(--terracotta)]'
                      : 'text-[var(--espresso)] hover:text-[var(--terracotta)]'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            {/* Right side actions */}
            <div className="flex items-center gap-3">
              {/* Language Switcher */}
              <button
                onClick={() => setLanguage(language === 'it' ? 'en' : 'it')}
                className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-[var(--espresso)]/5 transition-colors"
              >
                <Globe className="w-4 h-4" />
                <span className="text-sm font-medium">{language.toUpperCase()}</span>
              </button>

              {/* WhatsApp Button - Desktop */}
              <a
                href="https://wa.me/393381541315"
                target="_blank"
                rel="noopener noreferrer"
                className="hidden md:flex items-center gap-2 px-4 py-2 bg-[#25D366] text-white rounded-lg hover:bg-[#20BA5A] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span className="text-sm">WhatsApp</span>
              </a>

              {/* Mobile Menu Toggle */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2 hover:bg-[var(--espresso)]/5 rounded-lg transition-colors"
              >
                {mobileMenuOpen ? (
                  <X className="w-6 h-6" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-[var(--espresso)]/10 bg-[var(--cream)]">
            <nav className="container mx-auto px-4 py-4 flex flex-col gap-2">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`px-4 py-3 rounded-lg transition-colors ${
                    isActive(item.path)
                      ? 'bg-[var(--terracotta)] text-white'
                      : 'text-[var(--espresso)] hover:bg-[var(--espresso)]/5'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              <a
                href="https://wa.me/393381541315"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-4 py-3 bg-[#25D366] text-white rounded-lg hover:bg-[#20BA5A] transition-colors mt-2"
              >
                <MessageCircle className="w-5 h-5" />
                <span>WhatsApp</span>
              </a>
            </nav>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">{children}</main>

      {/* Footer */}
      <footer className="bg-[var(--espresso)] text-[var(--cream)] mt-20">
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-[var(--terracotta)] rounded-full flex items-center justify-center">
                  <Coffee className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="heading-font text-lg">Ala Grande Caffè</div>
                  <div className="text-xs text-[var(--cream)]/60">Caffè Rosanò</div>
                </div>
              </div>
              <p className="text-sm text-[var(--cream)]/80 leading-relaxed">
                {t('footer.tagline')}
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-sm font-semibold mb-4">{t('footer.links')}</h3>
              <div className="flex flex-col gap-2">
                {navItems.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    className="text-sm text-[var(--cream)]/80 hover:text-[var(--golden)] transition-colors"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>

            {/* Contact & Social */}
            <div>
              <h3 className="text-sm font-semibold mb-4">{t('contact.title')}</h3>
              <div className="flex flex-col gap-3 text-sm text-[var(--cream)]/80">
                <div>
                  <div className="text-[var(--cream)] mb-1">Via San Gallo 29/31R</div>
                  <div>50129 Firenze FI, Italy</div>
                </div>
                <a href="tel:+393381541315" className="hover:text-[var(--golden)] transition-colors">
                  +39 338 154 1315
                </a>
                <a href="mailto:Maurino.rosano@gmail.com" className="hover:text-[var(--golden)] transition-colors">
                  Maurino.rosano@gmail.com
                </a>
                <div className="flex gap-4 mt-2">
                  <a href="#" className="hover:text-[var(--golden)] transition-colors" aria-label="Facebook">
                    <Facebook className="w-5 h-5" />
                  </a>
                  <a href="#" className="hover:text-[var(--golden)] transition-colors" aria-label="Instagram">
                    <Instagram className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-[var(--cream)]/10 pt-8 text-center text-sm text-[var(--cream)]/60">
            <p>© 2026 Ala Grande Caffè. {t('footer.rights')}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
