import { Link } from 'react-router';
import { ArrowRight, Award, Heart, Coffee, Star, MapPin, Clock, MessageCircle, Users, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Badge } from '../components/ui/badge';

export function HomePage() {
  const { t } = useLanguage();

  const bestsellers = [
    {
      name: 'Pistachio Croissant',
      nameIt: 'Cornetto al Pistacchio',
      description: 'Our signature massive pistachio croissant',
      descriptionIt: 'Il nostro caratteristico cornetto gigante al pistacchio',
      image: 'https://images.unsplash.com/photo-1703168080814-3cd5ba68343d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaXN0YWNoaW8lMjBjcm9pc3NhbnQlMjBjb2ZmZWUlMjBjYWZlfGVufDF8fHx8MTc4MDc1OTU5OHww&ixlib=rb-4.1.0&q=80&w=1080',
      price: '€5.50',
    },
    {
      name: 'Tiramisu Pancakes',
      nameIt: 'Pancakes al Tiramisù',
      description: 'Fluffy pancakes with mascarpone and coffee',
      descriptionIt: 'Pancakes soffici con mascarpone e caffè',
      image: 'https://images.unsplash.com/photo-1586210890635-c12f82f600a2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0aXJhbWlzdSUyMHBhbmNha2VzJTIwYnJlYWtmYXN0fGVufDF8fHx8MTc4MDc1OTYwMHww&ixlib=rb-4.1.0&q=80&w=1080',
      price: '€8.00',
    },
    {
      name: 'Cappuccino Grande',
      nameIt: 'Cappuccino Grande',
      description: 'Traditional Italian cappuccino with latte art',
      descriptionIt: 'Cappuccino italiano tradizionale con latte art',
      image: 'https://images.unsplash.com/photo-1592866668685-3cff6e90130d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXBwdWNjaW5vJTIwbGF0dGUlMjBhcnQlMjBmbG9yZW5jZXxlbnwxfHx8fDE3ODA3NTk1OTl8MA&ixlib=rb-4.1.0&q=80&w=1080',
      price: '€3.50',
    },
    {
      name: 'Yogurt Bowl',
      nameIt: 'Bowl di Yogurt',
      description: 'Fresh yogurt with granola and seasonal fruits',
      descriptionIt: 'Yogurt fresco con granola e frutta di stagione',
      image: 'https://images.unsplash.com/photo-1610441009633-b6ca9c6d4be2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b2d1cnQlMjBib3dsJTIwZ3Jhbm9sYSUyMGJlcnJpZXN8ZW58MXx8fHwxNzgwNzU5NjAyfDA&ixlib=rb-4.1.0&q=80&w=1080',
      price: '€6.50',
    },
  ];

  const reviews = [
    {
      name: 'Sarah M.',
      location: 'London, UK',
      rating: 5,
      text: 'The best coffee I had in Florence! The pistachio croissant is absolutely incredible. The staff gave us complimentary espresso shots while we waited. Amazing hospitality!',
      textIt: 'Il miglior caffè che ho bevuto a Firenze! Il cornetto al pistacchio è assolutamente incredibile. Il personale ci ha dato shot di espresso gratuiti mentre aspettavamo. Ospitalità straordinaria!',
    },
    {
      name: 'Marco R.',
      location: 'Milano, Italia',
      rating: 5,
      text: 'Authentic Florentine café with a soul. The tiramisu pancakes are to die for. Worth every minute of the queue!',
      textIt: 'Caffè fiorentino autentico con un\'anima. I pancakes al tiramisù sono da morire. Vale ogni minuto di coda!',
    },
    {
      name: 'Emily T.',
      location: 'New York, USA',
      rating: 5,
      text: 'This place is a gem! The atmosphere, the food, the service - everything is perfect. We came back three days in a row during our Florence trip.',
      textIt: 'Questo posto è un gioiello! L\'atmosfera, il cibo, il servizio - tutto è perfetto. Siamo tornati tre giorni di seguito durante il nostro viaggio a Firenze.',
    },
  ];

  const visitTimes = [
    { time: '7:00 - 9:00', label: t('home.morning'), status: 'busy' },
    { time: '9:00 - 11:00', label: t('home.morning'), status: 'moderate' },
    { time: '11:00 - 13:00', label: t('home.midday'), status: 'quiet' },
    { time: '13:00 - 15:00', label: t('home.afternoon'), status: 'moderate' },
    { time: '15:00 - 17:00', label: t('home.afternoon'), status: 'busy' },
  ];

  const features = [
    {
      icon: Heart,
      title: t('home.whyUs.hospitality'),
      description: t('home.whyUs.hospitalityDesc'),
    },
    {
      icon: Sparkles,
      title: t('home.whyUs.artisan'),
      description: t('home.whyUs.artisanDesc'),
    },
    {
      icon: Coffee,
      title: t('home.whyUs.authentic'),
      description: t('home.whyUs.authenticDesc'),
    },
    {
      icon: Award,
      title: t('home.whyUs.award'),
      description: t('home.whyUs.awardDesc'),
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[90vh] min-h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1653221407836-529b0dd16ebc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmbG9yZW5jZSUyMGl0YWx5JTIwc3RyZWV0JTIwY2FmZXxlbnwxfHx8fDE3ODA3NTk2MDB8MA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Florence cafe"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[var(--dark-roast)]/70 via-[var(--dark-roast)]/50 to-[var(--dark-roast)]/70" />
        </div>
        
        <div className="relative z-10 container mx-auto px-4 text-center text-white">
          {/* TripAdvisor Badge */}
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-6 border border-white/20">
            <Award className="w-5 h-5 text-[var(--golden)]" />
            <span className="text-sm">TripAdvisor Travelers' Choice</span>
          </div>

          <h1 className="heading-font text-5xl md:text-7xl mb-6 max-w-4xl mx-auto leading-tight">
            {t('hero.title')}
          </h1>
          <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto text-white/90">
            {t('hero.subtitle')}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/menu">
              <Button size="lg" className="bg-[var(--terracotta)] hover:bg-[var(--terracotta)]/90 text-white text-base px-8">
                {t('hero.viewMenu')}
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
            <a href="https://wa.me/393381541315" target="_blank" rel="noopener noreferrer">
              <Button size="lg" variant="outline" className="border-white/30 bg-white/10 backdrop-blur-sm text-white hover:bg-white/20 text-base px-8">
                <MessageCircle className="mr-2 w-5 h-5" />
                {t('hero.whatsapp')}
              </Button>
            </a>
            <Link to="/contact">
              <Button size="lg" variant="outline" className="border-white/30 bg-white/10 backdrop-blur-sm text-white hover:bg-white/20 text-base px-8">
                <MapPin className="mr-2 w-5 h-5" />
                {t('hero.visitUs')}
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Best Sellers Section */}
      <section className="py-20 container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="heading-font text-4xl md:text-5xl text-[var(--espresso)] mb-4">
            {t('home.bestsellers')}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {bestsellers.map((item, index) => (
            <Card key={index} className="overflow-hidden group hover:shadow-xl transition-shadow">
              <div className="aspect-square overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-5">
                <h3 className="heading-font text-xl text-[var(--espresso)] mb-2">
                  {item.name}
                </h3>
                <p className="text-sm text-[var(--espresso)]/70 mb-3">
                  {item.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-lg font-semibold text-[var(--terracotta)]">{item.price}</span>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link to="/menu">
            <Button size="lg" className="bg-[var(--espresso)] hover:bg-[var(--dark-roast)]">
              {t('hero.viewMenu')}
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="heading-font text-4xl md:text-5xl text-[var(--espresso)] mb-4">
              {t('home.whyUs')}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-[var(--pistachio)]/30 rounded-full flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="w-8 h-8 text-[var(--terracotta)]" />
                </div>
                <h3 className="heading-font text-xl text-[var(--espresso)] mb-3">
                  {feature.title}
                </h3>
                <p className="text-[var(--espresso)]/70">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Best Times to Visit */}
      <section className="py-20 container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="heading-font text-4xl md:text-5xl text-[var(--espresso)] mb-4">
            {t('home.visitTimes')}
          </h2>
          <p className="text-lg text-[var(--espresso)]/70">
            {t('home.visitTimes.desc')}
          </p>
        </div>

        <Card className="max-w-3xl mx-auto p-8">
          <div className="space-y-4">
            {visitTimes.map((item, index) => (
              <div key={index} className="flex items-center justify-between py-3 border-b last:border-b-0">
                <div className="flex items-center gap-4">
                  <Clock className="w-5 h-5 text-[var(--espresso)]/50" />
                  <div>
                    <div className="font-medium text-[var(--espresso)]">{item.time}</div>
                    <div className="text-sm text-[var(--espresso)]/60">{item.label}</div>
                  </div>
                </div>
                <Badge
                  className={
                    item.status === 'quiet'
                      ? 'bg-green-500/10 text-green-700 border-green-200'
                      : item.status === 'moderate'
                      ? 'bg-yellow-500/10 text-yellow-700 border-yellow-200'
                      : 'bg-red-500/10 text-red-700 border-red-200'
                  }
                >
                  {item.status === 'quiet' ? '🟢' : item.status === 'moderate' ? '🟡' : '🔴'}{' '}
                  {item.status === 'quiet' ? t('home.quiet') : item.status === 'moderate' ? t('home.moderate') : t('home.busy')}
                </Badge>
              </div>
            ))}
          </div>
        </Card>
      </section>

      {/* Reviews Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="heading-font text-4xl md:text-5xl text-[var(--espresso)] mb-4">
              {t('home.reviews')}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            {reviews.map((review, index) => (
              <Card key={index} className="p-6">
                <div className="flex gap-1 mb-3">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-[var(--golden)] text-[var(--golden)]" />
                  ))}
                </div>
                <p className="text-[var(--espresso)]/80 mb-4 leading-relaxed">
                  "{review.text}"
                </p>
                <div>
                  <div className="font-semibold text-[var(--espresso)]">{review.name}</div>
                  <div className="text-sm text-[var(--espresso)]/60">{review.location}</div>
                </div>
              </Card>
            ))}
          </div>

          <div className="text-center">
            <Link to="/reviews">
              <Button size="lg" variant="outline" className="border-[var(--espresso)] text-[var(--espresso)] hover:bg-[var(--espresso)] hover:text-white">
                {t('home.seeAll')}
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Location & Hours */}
      <section className="py-20 bg-[var(--espresso)] text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Hours */}
            <div>
              <h2 className="heading-font text-3xl mb-6">
                <Clock className="inline-block w-8 h-8 mr-3" />
                {t('home.hours')}
              </h2>
              <div className="space-y-3">
                {[
                  { day: t('day.monday'), hours: '7:00 - 17:00' },
                  { day: t('day.tuesday'), hours: '7:00 - 17:00' },
                  { day: t('day.wednesday'), hours: '7:00 - 17:00' },
                  { day: t('day.thursday'), hours: '7:00 - 17:00' },
                  { day: t('day.friday'), hours: '7:00 - 17:00' },
                  { day: t('day.saturday'), hours: '7:00 - 17:00' },
                  { day: t('day.sunday'), hours: '7:00 - 17:00' },
                ].map((day, index) => (
                  <div key={index} className="flex justify-between items-center py-2 border-b border-white/10">
                    <span className="font-medium">{day.day}</span>
                    <span className="text-[var(--golden)]">{day.hours}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Location */}
            <div>
              <h2 className="heading-font text-3xl mb-6">
                <MapPin className="inline-block w-8 h-8 mr-3" />
                {t('home.location')}
              </h2>
              <div className="mb-6">
                <p className="text-lg mb-2">Via San Gallo 29/31R</p>
                <p className="text-lg mb-4">50129 Firenze FI, Italy</p>
                <p className="text-white/80 mb-2">📞 +39 338 154 1315</p>
                <p className="text-white/80">✉️ Maurino.rosano@gmail.com</p>
              </div>
              <a
                href="https://maps.google.com/?q=Via+San+Gallo+29/31R,+50129+Firenze+FI,+Italy"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button className="bg-[var(--terracotta)] hover:bg-[var(--terracotta)]/90">
                  <MapPin className="mr-2 w-4 h-4" />
                  {t('contact.getDirections')}
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}