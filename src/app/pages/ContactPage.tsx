import { MapPin, Phone, Mail, Clock, MessageCircle, Facebook, Instagram } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';

export function ContactPage() {
  const { t } = useLanguage();

  const hours = [
    { day: t('day.monday'), hours: '7:00 - 17:00' },
    { day: t('day.tuesday'), hours: '7:00 - 17:00' },
    { day: t('day.wednesday'), hours: '7:00 - 17:00' },
    { day: t('day.thursday'), hours: '7:00 - 17:00' },
    { day: t('day.friday'), hours: '7:00 - 17:00' },
    { day: t('day.saturday'), hours: '7:00 - 17:00' },
    { day: t('day.sunday'), hours: '7:00 - 17:00' },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative py-24 bg-gradient-to-br from-[var(--espresso)] to-[var(--dark-roast)] text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="heading-font text-5xl md:text-6xl mb-4">
            {t('contact.title')}
          </h1>
          <p className="text-xl text-white/90">
            {t('contact.subtitle')}
          </p>
        </div>
      </section>

      {/* Contact Info */}
      <section className="py-16 container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Cards */}
          <div className="space-y-6">
            {/* Address */}
            <Card className="p-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[var(--terracotta)]/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-[var(--terracotta)]" />
                </div>
                <div className="flex-1">
                  <h3 className="heading-font text-xl text-[var(--espresso)] mb-2">
                    {t('contact.address')}
                  </h3>
                  <p className="text-[var(--espresso)]/80 mb-3">
                    Via San Gallo 29/31R<br />
                    50129 Firenze FI, Italy
                  </p>
                  <a
                    href="https://maps.google.com/?q=Via+San+Gallo+29/31R,+50129+Firenze+FI,+Italy"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button variant="outline" size="sm" className="border-[var(--terracotta)] text-[var(--terracotta)] hover:bg-[var(--terracotta)] hover:text-white">
                      {t('contact.getDirections')}
                    </Button>
                  </a>
                </div>
              </div>
            </Card>

            {/* Phone */}
            <Card className="p-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[var(--terracotta)]/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-[var(--terracotta)]" />
                </div>
                <div className="flex-1">
                  <h3 className="heading-font text-xl text-[var(--espresso)] mb-2">
                    {t('contact.phone')}
                  </h3>
                  <p className="text-[var(--espresso)]/80 mb-3">
                    +39 338 154 1315
                  </p>
                  <div className="flex gap-3">
                    <a href="tel:+393381541315">
                      <Button variant="outline" size="sm" className="border-[var(--terracotta)] text-[var(--terracotta)] hover:bg-[var(--terracotta)] hover:text-white">
                        <Phone className="w-4 h-4 mr-2" />
                        Call
                      </Button>
                    </a>
                    <a href="https://wa.me/393381541315" target="_blank" rel="noopener noreferrer">
                      <Button size="sm" className="bg-[#25D366] hover:bg-[#20BA5A] text-white">
                        <MessageCircle className="w-4 h-4 mr-2" />
                        WhatsApp
                      </Button>
                    </a>
                  </div>
                </div>
              </div>
            </Card>

            {/* Email */}
            <Card className="p-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[var(--terracotta)]/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 text-[var(--terracotta)]" />
                </div>
                <div className="flex-1">
                  <h3 className="heading-font text-xl text-[var(--espresso)] mb-2">
                    {t('contact.email')}
                  </h3>
                  <p className="text-[var(--espresso)]/80 mb-3">
                    Maurino.rosano@gmail.com
                  </p>
                  <a href="mailto:Maurino.rosano@gmail.com">
                    <Button variant="outline" size="sm" className="border-[var(--terracotta)] text-[var(--terracotta)] hover:bg-[var(--terracotta)] hover:text-white">
                      {t('contact.sendEmail')}
                    </Button>
                  </a>
                </div>
              </div>
            </Card>

            {/* Social Media */}
            <Card className="p-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[var(--terracotta)]/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <Instagram className="w-6 h-6 text-[var(--terracotta)]" />
                </div>
                <div className="flex-1">
                  <h3 className="heading-font text-xl text-[var(--espresso)] mb-2">
                    {t('contact.social')}
                  </h3>
                  <div className="flex gap-3">
                    <a
                      href="https://www.facebook.com/alagrandecaffe"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 bg-[#1877F2] rounded-full flex items-center justify-center text-white hover:bg-[#1564C0] transition-colors"
                      aria-label="Facebook"
                    >
                      <Facebook className="w-5 h-5" />
                    </a>
                    <a
                      href="https://www.instagram.com/alagrandecaffe"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 bg-gradient-to-r from-[#f09433] via-[#e6683c] to-[#bc1888] rounded-full flex items-center justify-center text-white hover:shadow-lg transition-shadow"
                      aria-label="Instagram"
                    >
                      <Instagram className="w-5 h-5" />
                    </a>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          {/* Hours */}
          <div>
            <Card className="p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-[var(--terracotta)]/10 rounded-full flex items-center justify-center">
                  <Clock className="w-6 h-6 text-[var(--terracotta)]" />
                </div>
                <h3 className="heading-font text-2xl text-[var(--espresso)]">
                  {t('contact.hours')}
                </h3>
              </div>
              
              <div className="space-y-3">
                {hours.map((day, index) => (
                  <div key={index} className="flex justify-between items-center py-3 border-b last:border-b-0">
                    <span className="font-medium text-[var(--espresso)]">{day.day}</span>
                    <span className="text-[var(--terracotta)]">{day.hours}</span>
                  </div>
                ))}
              </div>

              <div className="mt-6 p-4 bg-[var(--pistachio)]/20 rounded-lg">
                <p className="text-sm text-[var(--espresso)]/80 text-center">
                  {t('language') === 'it'
                    ? '⚠️ Questi orari sono ufficiali. Gli orari su altre piattaforme potrebbero essere diversi.'
                    : '⚠️ These hours are official. Hours on other platforms may differ.'}
                </p>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="mb-8 text-center">
              <h2 className="heading-font text-4xl text-[var(--espresso)] mb-4">
                {t('home.location')}
              </h2>
              <p className="text-lg text-[var(--espresso)]/70">
                {t('language') === 'it'
                  ? 'Nel cuore di Firenze, vicino all\'Accademia'
                  : 'In the heart of Florence, near the Accademia'}
              </p>
            </div>

            {/* Google Maps Embed */}
            <div className="aspect-video rounded-lg overflow-hidden shadow-xl">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2879.8!2d11.257!3d43.777!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDPCsDQ2JzM3LjIiTiAxMcKwMTUnMjUuMiJF!5e0!3m2!1sen!2sit!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Ala Grande Caffè Location"
              />
            </div>

            {/* Quick Info */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
              <Card className="p-6 text-center">
                <h4 className="font-semibold text-[var(--espresso)] mb-2">
                  {t('language') === 'it' ? 'Parcheggio' : 'Parking'}
                </h4>
                <p className="text-sm text-[var(--espresso)]/70">
                  {t('language') === 'it'
                    ? 'Parcheggio pubblico nelle vicinanze'
                    : 'Public parking nearby'}
                </p>
              </Card>
              <Card className="p-6 text-center">
                <h4 className="font-semibold text-[var(--espresso)] mb-2">
                  {t('language') === 'it' ? 'Trasporti' : 'Transport'}
                </h4>
                <p className="text-sm text-[var(--espresso)]/70">
                  {t('language') === 'it'
                    ? 'Fermata autobus a 2 minuti'
                    : 'Bus stop 2 minutes walk'}
                </p>
              </Card>
              <Card className="p-6 text-center">
                <h4 className="font-semibold text-[var(--espresso)] mb-2">
                  {t('language') === 'it' ? 'Nelle Vicinanze' : 'Nearby'}
                </h4>
                <p className="text-sm text-[var(--espresso)]/70">
                  {t('language') === 'it'
                    ? '5 minuti dall\'Accademia'
                    : '5 min from Accademia'}
                </p>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-[var(--espresso)] to-[var(--dark-roast)] text-white">
        <div className="container mx-auto px-4 text-center max-w-2xl">
          <h2 className="heading-font text-4xl mb-6">
            {t('language') === 'it' ? 'Ti Aspettiamo!' : 'We Look Forward to Seeing You!'}
          </h2>
          <p className="text-xl text-white/90 mb-8">
            {t('language') === 'it'
              ? 'Vieni a trovarci per un autentico caffè italiano e colazione indimenticabile.'
              : 'Come visit us for authentic Italian coffee and an unforgettable breakfast.'}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="https://wa.me/393381541315" target="_blank" rel="noopener noreferrer">
              <Button size="lg" className="bg-[#25D366] hover:bg-[#20BA5A] text-white">
                <MessageCircle className="mr-2 w-5 h-5" />
                {t('contact.sendWhatsApp')}
              </Button>
            </a>
            <a
              href="https://maps.google.com/?q=Via+San+Gallo+29/31R,+50129+Firenze+FI,+Italy"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button size="lg" variant="outline" className="border-white bg-white/10 text-white hover:bg-white/20">
                <MapPin className="mr-2 w-5 h-5" />
                {t('contact.getDirections')}
              </Button>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
