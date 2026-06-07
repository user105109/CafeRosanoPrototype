import { useLanguage } from '../context/LanguageContext';
import Masonry from 'react-responsive-masonry';

export function GalleryPage() {
  const { t } = useLanguage();

  const images = [
    {
      url: 'https://images.unsplash.com/photo-1703168080814-3cd5ba68343d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaXN0YWNoaW8lMjBjcm9pc3NhbnQlMjBjb2ZmZWUlMjBjYWZlfGVufDF8fHx8MTc4MDc1OTU5OHww&ixlib=rb-4.1.0&q=80&w=1080',
      alt: 'Pistachio croissant',
      category: 'pastries',
    },
    {
      url: 'https://images.unsplash.com/photo-1592866668685-3cff6e90130d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXBwdWNjaW5vJTIwbGF0dGUlMjBhcnQlMjBmbG9yZW5jZXxlbnwxfHx8fDE3ODA3NTk1OTl8MA&ixlib=rb-4.1.0&q=80&w=1080',
      alt: 'Cappuccino with latte art',
      category: 'coffee',
    },
    {
      url: 'https://images.unsplash.com/photo-1627362139686-2dc7fef67dd1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpdGFsaWFuJTIwY2FmZSUyMGludGVyaW9yJTIwdmludGFnZXxlbnwxfHx8fDE3ODA3NTk1OTl8MA&ixlib=rb-4.1.0&q=80&w=1080',
      alt: 'Cafe interior',
      category: 'interior',
    },
    {
      url: 'https://images.unsplash.com/photo-1586210890635-c12f82f600a2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0aXJhbWlzdSUyMHBhbmNha2VzJTIwYnJlYWtmYXN0fGVufDF8fHx8MTc4MDc1OTYwMHww&ixlib=rb-4.1.0&q=80&w=1080',
      alt: 'Tiramisu pancakes',
      category: 'pancakes',
    },
    {
      url: 'https://images.unsplash.com/photo-1653221407836-529b0dd16ebc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmbG9yZW5jZSUyMGl0YWx5JTIwc3RyZWV0JTIwY2FmZXxlbnwxfHx8fDE3ODA3NTk2MDB8MA&ixlib=rb-4.1.0&q=80&w=1080',
      alt: 'Florence street cafe',
      category: 'atmosphere',
    },
    {
      url: 'https://images.unsplash.com/photo-1532713107108-dfb5d8d2fc42?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYXJpc3RhJTIwbWFraW5nJTIwY29mZmVlJTIwZXNwcmVzc298ZW58MXx8fHwxNzgwNzU5NjAxfDA&ixlib=rb-4.1.0&q=80&w=1080',
      alt: 'Barista making coffee',
      category: 'coffee',
    },
    {
      url: 'https://images.unsplash.com/photo-1623334044303-241021148842?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpdGFsaWFuJTIwcGFzdHJ5JTIwYmFrZXJ5JTIwY3JvaXNzYW50c3xlbnwxfHx8fDE3ODA3NTk2MDF8MA&ixlib=rb-4.1.0&q=80&w=1080',
      alt: 'Italian pastries',
      category: 'pastries',
    },
    {
      url: 'https://images.unsplash.com/photo-1610441009633-b6ca9c6d4be2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b2d1cnQlMjBib3dsJTIwZ3Jhbm9sYSUyMGJlcnJpZXN8ZW58MXx8fHwxNzgwNzU5NjAyfDA&ixlib=rb-4.1.0&q=80&w=1080',
      alt: 'Yogurt bowl',
      category: 'breakfast',
    },
    {
      url: 'https://images.unsplash.com/photo-1481070414801-51fd732d7184?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYW5pbmklMjBzYW5kd2ljaCUyMGl0YWxpYW4lMjBmb29kfGVufDF8fHx8MTc4MDc1OTYwMnww&ixlib=rb-4.1.0&q=80&w=1080',
      alt: 'Panini sandwich',
      category: 'panini',
    },
    {
      url: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpY2VkJTIwY29mZmVlJTIwY29sZCUyMGJyZXd8ZW58MXx8fHwxNzgwNzI4MjMxfDA&ixlib=rb-4.1.0&q=80&w=1080',
      alt: 'Iced coffee',
      category: 'coffee',
    },
    {
      url: 'https://images.unsplash.com/photo-1613478223719-2ab802602423?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMG9yYW5nZSUyMGp1aWNlJTIwYnJlYWtmYXN0fGVufDF8fHx8MTc4MDc1OTYwM3ww&ixlib=rb-4.1.0&q=80&w=1080',
      alt: 'Fresh orange juice',
      category: 'drinks',
    },
    {
      url: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2ZmZWUlMjBiZWFucyUyMHJvYXN0ZWQlMjBlc3ByZXNzb3xlbnwxfHx8fDE3ODA3NTk2MDN8MA&ixlib=rb-4.1.0&q=80&w=1080',
      alt: 'Coffee beans',
      category: 'coffee',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative py-24 bg-gradient-to-br from-[var(--espresso)] to-[var(--dark-roast)] text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="heading-font text-5xl md:text-6xl mb-4">
            {t('gallery.title')}
          </h1>
          <p className="text-xl text-white/90">
            {t('gallery.subtitle')}
          </p>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-16 container mx-auto px-4">
        <Masonry columnsCount={3} gutter="1.5rem" className="hidden md:block">
          {images.map((image, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 group cursor-pointer"
            >
              <img
                src={image.url}
                alt={image.alt}
                className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
          ))}
        </Masonry>

        {/* Mobile Grid */}
        <div className="grid grid-cols-1 md:hidden gap-6">
          {images.map((image, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300"
            >
              <img
                src={image.url}
                alt={image.alt}
                className="w-full h-auto object-cover"
              />
            </div>
          ))}
        </div>
      </section>

      {/* Instagram CTA */}
      <section className="py-20 bg-gradient-to-br from-[var(--pistachio)]/20 to-[var(--golden)]/20">
        <div className="container mx-auto px-4 text-center max-w-2xl">
          <h2 className="heading-font text-4xl text-[var(--espresso)] mb-6">
            {t('language') === 'it' ? 'Seguici su Instagram' : 'Follow Us on Instagram'}
          </h2>
          <p className="text-lg text-[var(--espresso)]/80 mb-8">
            {t('language') === 'it'
              ? 'Condividi i tuoi momenti ad Ala Grande Caffè con #AlaGrandeCaffe'
              : 'Share your moments at Ala Grande Caffè with #AlaGrandeCaffe'}
          </p>
          <a
            href="https://www.instagram.com/alagrandecaffe"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[#f09433] via-[#e6683c] to-[#bc1888] text-white rounded-lg hover:shadow-lg transition-shadow"
          >
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
            </svg>
            <span>@alagrandecaffe</span>
          </a>
        </div>
      </section>
    </div>
  );
}
