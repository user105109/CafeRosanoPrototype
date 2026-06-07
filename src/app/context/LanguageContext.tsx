import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'it' | 'en';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations = {
  it: {
    // Navigation
    'nav.home': 'Home',
    'nav.menu': 'Menu',
    'nav.about': 'Chi Siamo',
    'nav.gallery': 'Galleria',
    'nav.reviews': 'Recensioni',
    'nav.contact': 'Contatti',
    
    // Hero
    'hero.title': 'Il caffè più amato di Firenze',
    'hero.subtitle': 'Caffè artigianale, colazioni indimenticabili e autentica ospitalità fiorentina.',
    'hero.viewMenu': 'Visualizza Menu',
    'hero.whatsapp': 'WhatsApp',
    'hero.visitUs': 'Visitaci',
    
    // Home sections
    'home.bestsellers': 'I Nostri Best Sellers',
    'home.whyUs': 'Perché Ala Grande Caffè',
    'home.whyUs.hospitality': 'Ospitalità Eccezionale',
    'home.whyUs.hospitalityDesc': 'Ricevi mini croissant o shot di espresso gratuiti mentre aspetti',
    'home.whyUs.artisan': 'Qualità Artigianale',
    'home.whyUs.artisanDesc': 'Ogni piatto è preparato con passione e ingredienti premium',
    'home.whyUs.authentic': 'Autentico Fiorentino',
    'home.whyUs.authenticDesc': 'Radicato nella tradizione del caffè di Firenze dal cuore della città',
    'home.whyUs.award': 'Premiato',
    'home.whyUs.awardDesc': "Vincitore del TripAdvisor Travelers' Choice Award",
    'home.visitTimes': 'Momenti Migliori per Visitare',
    'home.visitTimes.desc': 'Pianifica la tua visita per evitare le code',
    'home.morning': 'Mattina',
    'home.midday': 'Mezzogiorno',
    'home.afternoon': 'Pomeriggio',
    'home.quiet': 'Tranquillo',
    'home.moderate': 'Moderato',
    'home.busy': 'Affollato',
    'home.reviews': 'Cosa Dicono i Clienti',
    'home.seeAll': 'Vedi Tutte le Recensioni',
    'home.hours': 'Orari di Apertura',
    'home.location': 'Posizione',
    
    // Menu
    'menu.title': 'Il Nostro Menu',
    'menu.subtitle': 'Dalla tradizione italiana alle specialità contemporanee',
    'menu.coffee': 'Caffè',
    'menu.breakfast': 'Colazione',
    'menu.pastries': 'Pasticceria',
    'menu.pancakes': 'Pancakes',
    'menu.paninis': 'Panini',
    'menu.bagels': 'Bagel',
    'menu.cold': 'Bevande Fredde',
    'menu.juices': 'Succhi Freschi',
    'menu.tea': 'Tè',
    'menu.vegetarian': 'Vegetariano',
    'menu.nuts': 'Contiene Noci',
    'menu.glutenFree': 'Senza Glutine',
    'menu.download': 'Scarica Menu PDF',
    
    // About
    'about.title': 'La Nostra Storia',
    'about.subtitle': 'Passione per il caffè nel cuore di Firenze',
    'about.story': 'Ala Grande Caffè (Caffè Rosanò) è uno dei caffè più amati di Firenze, famoso per la sua eccezionale ospitalità e le lunghe file di clienti fedeli. Situato in Via San Gallo, siamo diventati una destinazione essenziale sia per i locali che per i turisti in cerca di un autentico caffè italiano e colazioni indimenticabili.',
    'about.passion': 'La Nostra Passione',
    'about.passionDesc': 'Ogni tazza di caffè e ogni piatto è preparato con cura e dedizione, utilizzando solo ingredienti di alta qualità.',
    'about.community': 'Parte della Comunità',
    'about.communityDesc': 'Siamo orgogliosi di essere parte del tessuto di Firenze, servendo residenti e visitatori con la stessa calorosa ospitalità.',
    'about.tradition': 'Tradizione e Innovazione',
    'about.traditionDesc': 'Rispettiamo la tradizione del caffè italiano mentre abbracciamo sapori contemporanei come i nostri famosi pancakes al pistacchio.',
    
    // Gallery
    'gallery.title': 'Galleria',
    'gallery.subtitle': 'Momenti dal nostro caffè',
    
    // Reviews
    'reviews.title': 'Recensioni',
    'reviews.subtitle': 'Cosa dicono i nostri ospiti',
    'reviews.award': "Vincitore del TripAdvisor Travelers' Choice Award",
    
    // Contact
    'contact.title': 'Contatti',
    'contact.subtitle': 'Vieni a trovarci',
    'contact.address': 'Indirizzo',
    'contact.phone': 'Telefono',
    'contact.email': 'Email',
    'contact.hours': 'Orari',
    'contact.social': 'Social Media',
    'contact.getDirections': 'Ottieni Indicazioni',
    'contact.sendWhatsApp': 'Invia WhatsApp',
    'contact.sendEmail': 'Invia Email',
    
    // Days
    'day.monday': 'Lunedì',
    'day.tuesday': 'Martedì',
    'day.wednesday': 'Mercoledì',
    'day.thursday': 'Giovedì',
    'day.friday': 'Venerdì',
    'day.saturday': 'Sabato',
    'day.sunday': 'Domenica',
    
    // Footer
    'footer.tagline': 'Caffè artigianale e autentica ospitalità fiorentina',
    'footer.links': 'Link Rapidi',
    'footer.follow': 'Seguici',
    'footer.rights': 'Tutti i diritti riservati.',
  },
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.menu': 'Menu',
    'nav.about': 'About',
    'nav.gallery': 'Gallery',
    'nav.reviews': 'Reviews',
    'nav.contact': 'Contact',
    
    // Hero
    'hero.title': "Florence's Most Beloved Coffee Shop",
    'hero.subtitle': 'Artisan coffee, unforgettable breakfasts, and genuine Florentine hospitality.',
    'hero.viewMenu': 'View Menu',
    'hero.whatsapp': 'WhatsApp',
    'hero.visitUs': 'Visit Us',
    
    // Home sections
    'home.bestsellers': 'Our Best Sellers',
    'home.whyUs': 'Why Ala Grande Caffè',
    'home.whyUs.hospitality': 'Exceptional Hospitality',
    'home.whyUs.hospitalityDesc': 'Receive complimentary mini croissants or espresso shots while you wait',
    'home.whyUs.artisan': 'Artisan Quality',
    'home.whyUs.artisanDesc': 'Every dish crafted with passion and premium ingredients',
    'home.whyUs.authentic': 'Authentic Florentine',
    'home.whyUs.authenticDesc': "Rooted in Florence's coffee tradition from the heart of the city",
    'home.whyUs.award': 'Award-Winning',
    'home.whyUs.awardDesc': "TripAdvisor Travelers' Choice Award winner",
    'home.visitTimes': 'Best Times to Visit',
    'home.visitTimes.desc': 'Plan your visit to avoid the queues',
    'home.morning': 'Morning',
    'home.midday': 'Midday',
    'home.afternoon': 'Afternoon',
    'home.quiet': 'Quiet',
    'home.moderate': 'Moderate',
    'home.busy': 'Busy',
    'home.reviews': 'What Customers Say',
    'home.seeAll': 'See All Reviews',
    'home.hours': 'Opening Hours',
    'home.location': 'Location',
    
    // Menu
    'menu.title': 'Our Menu',
    'menu.subtitle': 'From Italian tradition to contemporary specialties',
    'menu.coffee': 'Coffee',
    'menu.breakfast': 'Breakfast',
    'menu.pastries': 'Pastries',
    'menu.pancakes': 'Pancakes',
    'menu.paninis': 'Paninis',
    'menu.bagels': 'Bagels',
    'menu.cold': 'Cold Drinks',
    'menu.juices': 'Fresh Juices',
    'menu.tea': 'Tea',
    'menu.vegetarian': 'Vegetarian',
    'menu.nuts': 'Contains Nuts',
    'menu.glutenFree': 'Gluten Free',
    'menu.download': 'Download PDF Menu',
    
    // About
    'about.title': 'Our Story',
    'about.subtitle': 'A passion for coffee in the heart of Florence',
    'about.story': 'Ala Grande Caffè (Caffè Rosanò) is one of Florence\'s most beloved coffee shops, renowned for its exceptional hospitality and long queues of loyal customers. Located on Via San Gallo, we\'ve become an essential destination for both locals and tourists seeking authentic Italian coffee and unforgettable breakfasts.',
    'about.passion': 'Our Passion',
    'about.passionDesc': 'Every cup of coffee and every dish is prepared with care and dedication, using only the finest ingredients.',
    'about.community': 'Part of the Community',
    'about.communityDesc': 'We take pride in being part of Florence\'s fabric, serving residents and visitors with the same warm hospitality.',
    'about.tradition': 'Tradition Meets Innovation',
    'about.traditionDesc': 'We honor traditional Italian coffee culture while embracing contemporary flavors like our famous pistachio pancakes.',
    
    // Gallery
    'gallery.title': 'Gallery',
    'gallery.subtitle': 'Moments from our café',
    
    // Reviews
    'reviews.title': 'Reviews',
    'reviews.subtitle': 'What our guests say',
    'reviews.award': "TripAdvisor Travelers' Choice Award Winner",
    
    // Contact
    'contact.title': 'Contact',
    'contact.subtitle': 'Come visit us',
    'contact.address': 'Address',
    'contact.phone': 'Phone',
    'contact.email': 'Email',
    'contact.hours': 'Hours',
    'contact.social': 'Social Media',
    'contact.getDirections': 'Get Directions',
    'contact.sendWhatsApp': 'Send WhatsApp',
    'contact.sendEmail': 'Send Email',
    
    // Days
    'day.monday': 'Monday',
    'day.tuesday': 'Tuesday',
    'day.wednesday': 'Wednesday',
    'day.thursday': 'Thursday',
    'day.friday': 'Friday',
    'day.saturday': 'Saturday',
    'day.sunday': 'Sunday',
    
    // Footer
    'footer.tagline': 'Artisan coffee and authentic Florentine hospitality',
    'footer.links': 'Quick Links',
    'footer.follow': 'Follow Us',
    'footer.rights': 'All rights reserved.',
  },
};

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('it');

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations['it']] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
