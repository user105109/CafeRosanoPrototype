import { Star, Award, ThumbsUp } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { Card } from '../components/ui/card';
import { Badge } from '../components/ui/badge';

export function ReviewsPage() {
  const { language, t } = useLanguage();

  const reviews = [
    {
      name: 'Sarah Mitchell',
      location: 'London, UK',
      date: 'May 2026',
      rating: 5,
      title: 'Best coffee in Florence!',
      titleIt: 'Il miglior caffè di Firenze!',
      text: 'The best coffee I had in Florence! The pistachio croissant is absolutely incredible and worth the hype. The staff gave us complimentary espresso shots while we waited in line. Amazing hospitality!',
      textIt: 'Il miglior caffè che ho bevuto a Firenze! Il cornetto al pistacchio è assolutamente incredibile e vale l\'attesa. Il personale ci ha dato shot di espresso gratuiti mentre aspettavamo in fila. Ospitalità straordinaria!',
      verified: true,
    },
    {
      name: 'Marco Rossi',
      location: 'Milano, Italia',
      date: 'April 2026',
      rating: 5,
      title: 'Authentic Florentine experience',
      titleIt: 'Esperienza fiorentina autentica',
      text: 'Authentic Florentine café with a soul. The tiramisu pancakes are to die for. Worth every minute of the queue! The atmosphere is warm and welcoming.',
      textIt: 'Caffè fiorentino autentico con un\'anima. I pancakes al tiramisù sono da morire. Vale ogni minuto di coda! L\'atmosfera è calda e accogliente.',
      verified: true,
    },
    {
      name: 'Emily Thompson',
      location: 'New York, USA',
      date: 'May 2026',
      rating: 5,
      title: 'A gem in Florence',
      titleIt: 'Un gioiello a Firenze',
      text: 'This place is a gem! The atmosphere, the food, the service - everything is perfect. We came back three days in a row during our Florence trip. The cappuccino art is beautiful.',
      textIt: 'Questo posto è un gioiello! L\'atmosfera, il cibo, il servizio - tutto è perfetto. Siamo tornati tre giorni di seguito durante il nostro viaggio a Firenze. L\'arte del cappuccino è bellissima.',
      verified: true,
    },
    {
      name: 'Luca Ferrari',
      location: 'Roma, Italia',
      date: 'March 2026',
      rating: 5,
      title: 'Incredible hospitality',
      titleIt: 'Ospitalità incredibile',
      text: 'The owners and staff are incredibly friendly and welcoming. They truly care about their customers. The quality of the coffee and pastries is outstanding.',
      textIt: 'I proprietari e il personale sono incredibilmente cordiali e accoglienti. Si preoccupano davvero dei loro clienti. La qualità del caffè e dei pasticcini è eccezionale.',
      verified: true,
    },
    {
      name: 'Sophie Laurent',
      location: 'Paris, France',
      date: 'April 2026',
      rating: 5,
      title: 'Must visit in Florence',
      titleIt: 'Da visitare assolutamente a Firenze',
      text: 'A must-visit when in Florence! The pancakes are huge and delicious. Great variety on the menu. The staff speaks English which was very helpful for us.',
      textIt: 'Da visitare assolutamente quando si è a Firenze! I pancakes sono enormi e deliziosi. Grande varietà nel menu. Il personale parla inglese, il che è stato molto utile per noi.',
      verified: true,
    },
    {
      name: 'Giovanni Bianchi',
      location: 'Firenze, Italia',
      date: 'May 2026',
      rating: 5,
      title: 'Il nostro caffè preferito',
      titleIt: 'Il nostro caffè preferito',
      text: 'As a local, this is my favorite coffee shop in Florence. The quality is always consistent and the atmosphere feels like home. Mauro and the team are wonderful!',
      textIt: 'Come locale, questo è il mio caffè preferito a Firenze. La qualità è sempre costante e l\'atmosfera è come a casa. Mauro e il team sono meravigliosi!',
      verified: true,
    },
    {
      name: 'Alexandra Chen',
      location: 'Singapore',
      date: 'March 2026',
      rating: 5,
      title: 'Outstanding brunch',
      titleIt: 'Brunch eccezionale',
      text: 'Outstanding brunch experience! The American-style breakfast plates are huge and delicious. Coffee is perfectly made. The queue moves fast despite being long.',
      textIt: 'Esperienza di brunch eccezionale! I piatti della colazione in stile americano sono enormi e deliziosi. Il caffè è fatto perfettamente. La coda si muove velocemente nonostante sia lunga.',
      verified: true,
    },
    {
      name: 'Thomas Wagner',
      location: 'Berlin, Germany',
      date: 'April 2026',
      rating: 5,
      title: 'Perfect start to the day',
      titleIt: 'Inizio perfetto della giornata',
      text: 'Perfect way to start the day in Florence! The yogurt bowl with fresh berries was amazing. Very friendly service and great location near the Accademia.',
      textIt: 'Modo perfetto per iniziare la giornata a Firenze! La bowl di yogurt con frutti di bosco freschi era fantastica. Servizio molto cordiale e ottima posizione vicino all\'Accademia.',
      verified: true,
    },
    {
      name: 'Maria Santos',
      location: 'Lisbon, Portugal',
      date: 'May 2026',
      rating: 5,
      title: 'Love everything about it',
      titleIt: 'Amo tutto di questo posto',
      text: 'Love everything about this place! The vibe, the coffee, the pastries. They also have great vegetarian options. Highly recommend the panini caprese!',
      textIt: 'Amo tutto di questo posto! L\'atmosfera, il caffè, i pasticcini. Hanno anche ottime opzioni vegetariane. Consiglio vivamente il panino caprese!',
      verified: true,
    },
    {
      name: 'David Kim',
      location: 'Seoul, South Korea',
      date: 'March 2026',
      rating: 5,
      title: 'Best pistachio croissant ever',
      titleIt: 'Il miglior cornetto al pistacchio di sempre',
      text: 'The pistachio croissant is the best I\'ve ever had! Flaky, buttery, and filled with real pistachio cream. The iced coffee was also excellent. Will definitely come back!',
      textIt: 'Il cornetto al pistacchio è il migliore che abbia mai assaggiato! Sfogliato, burroso e ripieno di vera crema di pistacchio. Anche il caffè freddo era eccellente. Tornerò sicuramente!',
      verified: true,
    },
    {
      name: 'Isabella Romano',
      location: 'Napoli, Italia',
      date: 'April 2026',
      rating: 5,
      title: 'Sempre eccellente',
      titleIt: 'Sempre eccellente',
      text: 'We visit every time we\'re in Florence. The quality never disappoints. The team remembers regular customers which is a nice touch. Truly a special place.',
      textIt: 'Visitiamo ogni volta che siamo a Firenze. La qualità non delude mai. Il team ricorda i clienti abituali, il che è un bel tocco. Davvero un posto speciale.',
      verified: true,
    },
    {
      name: 'James Anderson',
      location: 'Los Angeles, USA',
      date: 'May 2026',
      rating: 5,
      title: 'Tourist-friendly and delicious',
      titleIt: 'Adatto ai turisti e delizioso',
      text: 'Very tourist-friendly with English-speaking staff. The menu has something for everyone. The pancakes were American-sized which was a pleasant surprise in Italy!',
      textIt: 'Molto adatto ai turisti con personale che parla inglese. Il menu ha qualcosa per tutti. I pancakes erano di dimensioni americane, il che è stata una piacevole sorpresa in Italia!',
      verified: true,
    },
  ];

  const stats = [
    { label: language === 'it' ? 'Valutazione Media' : 'Average Rating', value: '5.0', icon: Star },
    { label: language === 'it' ? 'Recensioni Totali' : 'Total Reviews', value: '2,500+', icon: ThumbsUp },
    { label: language === 'it' ? 'Recensioni 5 Stelle' : '5-Star Reviews', value: '98%', icon: Award },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative py-24 bg-gradient-to-br from-[var(--espresso)] to-[var(--dark-roast)] text-white">
        <div className="container mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-6 border border-white/20">
            <Award className="w-5 h-5 text-[var(--golden)]" />
            <span className="text-sm">{t('reviews.award')}</span>
          </div>
          <h1 className="heading-font text-5xl md:text-6xl mb-4">
            {t('reviews.title')}
          </h1>
          <p className="text-xl text-white/90">
            {t('reviews.subtitle')}
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {stats.map((stat, index) => (
            <Card key={index} className="p-8 text-center hover:shadow-lg transition-shadow">
              <stat.icon className="w-12 h-12 mx-auto mb-4 text-[var(--terracotta)]" />
              <div className="heading-font text-4xl text-[var(--espresso)] mb-2">{stat.value}</div>
              <div className="text-sm text-[var(--espresso)]/70">{stat.label}</div>
            </Card>
          ))}
        </div>
      </section>

      {/* Reviews Grid */}
      <section className="py-16 container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review, index) => (
            <Card key={index} className="p-6 hover:shadow-xl transition-shadow">
              {/* Rating */}
              <div className="flex items-center gap-2 mb-4">
                <div className="flex gap-1">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-[var(--golden)] text-[var(--golden)]" />
                  ))}
                </div>
                {review.verified && (
                  <Badge variant="outline" className="text-xs border-green-500 text-green-700">
                    {language === 'it' ? 'Verificato' : 'Verified'}
                  </Badge>
                )}
              </div>

              {/* Title */}
              <h3 className="heading-font text-lg text-[var(--espresso)] mb-3">
                {language === 'it' && review.titleIt ? review.titleIt : review.title}
              </h3>

              {/* Review Text */}
              <p className="text-sm text-[var(--espresso)]/80 leading-relaxed mb-4">
                "{language === 'it' && review.textIt ? review.textIt : review.text}"
              </p>

              {/* Author Info */}
              <div className="pt-4 border-t border-[var(--espresso)]/10">
                <div className="font-semibold text-[var(--espresso)]">{review.name}</div>
                <div className="text-xs text-[var(--espresso)]/60">{review.location}</div>
                <div className="text-xs text-[var(--espresso)]/50 mt-1">{review.date}</div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[var(--pistachio)]/20">
        <div className="container mx-auto px-4 text-center max-w-2xl">
          <h2 className="heading-font text-4xl text-[var(--espresso)] mb-6">
            {language === 'it' ? 'Condividi la Tua Esperienza' : 'Share Your Experience'}
          </h2>
          <p className="text-lg text-[var(--espresso)]/80 mb-8">
            {language === 'it'
              ? 'Siamo sempre felici di sentire da voi! Condividi la tua esperienza su TripAdvisor, Google o Instagram.'
              : 'We always love to hear from you! Share your experience on TripAdvisor, Google, or Instagram.'}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://www.tripadvisor.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#00AF87] text-white rounded-lg hover:bg-[#009874] transition-colors"
            >
              <Award className="w-5 h-5" />
              <span>TripAdvisor</span>
            </a>
            <a
              href="https://www.google.com/maps"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#4285F4] text-white rounded-lg hover:bg-[#3367D6] transition-colors"
            >
              <Star className="w-5 h-5" />
              <span>Google</span>
            </a>
            <a
              href="https://www.instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-[#f09433] via-[#e6683c] to-[#bc1888] text-white rounded-lg hover:shadow-lg transition-shadow"
            >
              <ThumbsUp className="w-5 h-5" />
              <span>Instagram</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
