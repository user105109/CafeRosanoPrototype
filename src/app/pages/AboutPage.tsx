import { Heart, Coffee, Users, Award, Star, TrendingUp } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { Card } from '../components/ui/card';

export function AboutPage() {
  const { language, t } = useLanguage();

  const values = [
    {
      icon: Heart,
      title: t('about.passion'),
      description: t('about.passionDesc'),
    },
    {
      icon: Users,
      title: t('about.community'),
      description: t('about.communityDesc'),
    },
    {
      icon: Coffee,
      title: t('about.tradition'),
      description: t('about.traditionDesc'),
    },
  ];

  const stats = [
    { icon: Star, value: '5.0', label: language === 'it' ? 'Valutazione Media' : 'Average Rating' },
    { icon: Users, value: '1000+', label: language === 'it' ? 'Clienti al Giorno' : 'Daily Customers' },
    { icon: Coffee, value: '500+', label: language === 'it' ? 'Caffè Serviti' : 'Coffees Served' },
    { icon: Award, value: '2024', label: "TripAdvisor Travelers' Choice" },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1627362139686-2dc7fef67dd1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpdGFsaWFuJTIwY2FmZSUyMGludGVyaW9yJTIwdmludGFnZXxlbnwxfHx8fDE3ODA3NTk1OTl8MA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Cafe interior"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[var(--dark-roast)]/80 via-[var(--dark-roast)]/70 to-[var(--cream)]" />
        </div>
        
        <div className="relative z-10 container mx-auto px-4 text-center">
          <h1 className="heading-font text-5xl md:text-7xl text-white mb-6">
            {t('about.title')}
          </h1>
          <p className="text-xl text-white/90 max-w-2xl mx-auto">
            {t('about.subtitle')}
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <img
                src="https://images.unsplash.com/photo-1532713107108-dfb5d8d2fc42?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYXJpc3RhJTIwbWFraW5nJTIwY29mZmVlJTIwZXNwcmVzc298ZW58MXx8fHwxNzgwNzU5NjAxfDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Barista making coffee"
                className="rounded-lg shadow-xl w-full"
              />
            </div>
            <div>
              <h2 className="heading-font text-3xl md:text-4xl text-[var(--espresso)] mb-6">
                {language === 'it' ? 'La Nostra Storia' : 'Our Story'}
              </h2>
              <p className="text-lg text-[var(--espresso)]/80 leading-relaxed mb-4">
                {t('about.story')}
              </p>
              <p className="text-lg text-[var(--espresso)]/80 leading-relaxed">
                {language === 'it' 
                  ? 'Dal momento in cui varchi la porta, sei accolto con un sorriso caloroso e l\'aroma del caffè appena preparato. La nostra squadra dedicata lavora instancabilmente per garantire che ogni visita sia memorabile, offrendo spesso mini croissant o shot di espresso gratuiti ai clienti che attendono.'
                  : 'From the moment you walk through the door, you\'re greeted with a warm smile and the aroma of freshly brewed coffee. Our dedicated team works tirelessly to ensure every visit is memorable, often offering complimentary mini croissants or espresso shots to customers waiting in line.'}
              </p>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
            {stats.map((stat, index) => (
              <Card key={index} className="p-6 text-center hover:shadow-lg transition-shadow">
                <stat.icon className="w-10 h-10 mx-auto mb-3 text-[var(--terracotta)]" />
                <div className="heading-font text-3xl text-[var(--espresso)] mb-2">{stat.value}</div>
                <div className="text-sm text-[var(--espresso)]/70">{stat.label}</div>
              </Card>
            ))}
          </div>

          {/* Values */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <div key={index} className="text-center">
                <div className="w-20 h-20 bg-[var(--pistachio)]/30 rounded-full flex items-center justify-center mx-auto mb-4">
                  <value.icon className="w-10 h-10 text-[var(--terracotta)]" />
                </div>
                <h3 className="heading-font text-2xl text-[var(--espresso)] mb-3">
                  {value.title}
                </h3>
                <p className="text-[var(--espresso)]/70 leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Image Gallery */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="aspect-square overflow-hidden rounded-lg">
              <img
                src="https://images.unsplash.com/photo-1623334044303-241021148842?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpdGFsaWFuJTIwcGFzdHJ5JTIwYmFrZXJ5JTIwY3JvaXNzYW50c3xlbnwxfHx8fDE3ODA3NTk2MDF8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Pastries"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="aspect-square overflow-hidden rounded-lg">
              <img
                src="https://images.unsplash.com/photo-1592866668685-3cff6e90130d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXBwdWNjaW5vJTIwbGF0dGUlMjBhcnQlMjBmbG9yZW5jZXxlbnwxfHx8fDE3ODA3NTk1OTl8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Cappuccino"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="aspect-square overflow-hidden rounded-lg">
              <img
                src="https://images.unsplash.com/photo-1703168080814-3cd5ba68343d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaXN0YWNoaW8lMjBjcm9pc3NhbnQlMjBjb2ZmZWUlMjBjYWZlfGVufDF8fHx8MTc4MDc1OTU5OHww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Pistachio croissant"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Team Message */}
      <section className="py-20 bg-[var(--espresso)] text-white">
        <div className="container mx-auto px-4 text-center max-w-3xl">
          <h2 className="heading-font text-4xl mb-6">
            {language === 'it' ? 'Il Nostro Team' : 'Our Team'}
          </h2>
          <p className="text-xl text-white/90 leading-relaxed mb-8">
            {language === 'it'
              ? 'Guidati da Mauro Rosanò e il nostro team appassionato, ci impegniamo ogni giorno a creare esperienze memorabili per ogni cliente. La vostra soddisfazione e felicità sono la nostra massima priorità.'
              : 'Led by Mauro Rosanò and our passionate team, we strive every day to create memorable experiences for every customer. Your satisfaction and happiness are our top priority.'}
          </p>
          <div className="flex items-center justify-center gap-2 text-[var(--golden)]">
            <Heart className="w-6 h-6 fill-current" />
            <span className="text-lg">
              {language === 'it' ? 'Con amore da Firenze' : 'With love from Florence'}
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
