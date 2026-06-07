import { useState } from 'react';
import { Download, Leaf, Nut, Wheat } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';

export function MenuPage() {
  const { language, t } = useLanguage();

  const menuData = {
    coffee: [
      { name: 'Espresso', nameIt: 'Espresso', price: '€1.50', dietary: [] },
      { name: 'Cappuccino', nameIt: 'Cappuccino', price: '€2.50', dietary: [] },
      { name: 'Cappuccino Grande', nameIt: 'Cappuccino Grande', price: '€3.50', dietary: [] },
      { name: 'Latte Macchiato', nameIt: 'Latte Macchiato', price: '€3.00', dietary: [] },
      { name: 'Americano', nameIt: 'Americano', price: '€2.00', dietary: [] },
      { name: 'Flat White', nameIt: 'Flat White', price: '€3.00', dietary: [] },
    ],
    breakfast: [
      { name: 'American Breakfast Plate', nameIt: 'Colazione Americana', price: '€12.00', description: 'Eggs, bacon, toast, potatoes', descriptionIt: 'Uova, bacon, toast, patate', dietary: [] },
      { name: 'Italian Breakfast', nameIt: 'Colazione Italiana', price: '€8.00', description: 'Croissant, cappuccino, fresh juice', descriptionIt: 'Cornetto, cappuccino, succo fresco', dietary: [] },
      { name: 'Avocado Toast', nameIt: 'Toast all\'Avocado', price: '€9.00', description: 'Sourdough, avocado, poached egg, cherry tomatoes', descriptionIt: 'Pane a lievitazione naturale, avocado, uovo in camicia, pomodorini', dietary: ['vegetarian'] },
      { name: 'Yogurt Bowl', nameIt: 'Bowl di Yogurt', price: '€6.50', description: 'Greek yogurt, granola, fresh berries, honey', descriptionIt: 'Yogurt greco, granola, frutti di bosco freschi, miele', dietary: ['vegetarian', 'nuts'] },
    ],
    pastries: [
      { name: 'Pistachio Croissant', nameIt: 'Cornetto al Pistacchio', price: '€5.50', description: 'Our famous massive pistachio croissant', descriptionIt: 'Il nostro famoso cornetto gigante al pistacchio', dietary: ['nuts'] },
      { name: 'Plain Croissant', nameIt: 'Cornetto Semplice', price: '€2.50', dietary: [] },
      { name: 'Chocolate Croissant', nameIt: 'Cornetto al Cioccolato', price: '€3.00', dietary: [] },
      { name: 'Almond Croissant', nameIt: 'Cornetto alle Mandorle', price: '€4.00', dietary: ['nuts'] },
      { name: 'Cinnamon Roll', nameIt: 'Girella alla Cannella', price: '€4.50', dietary: [] },
      { name: 'Muffin', nameIt: 'Muffin', price: '€3.50', description: 'Various flavors available', descriptionIt: 'Vari gusti disponibili', dietary: [] },
    ],
    pancakes: [
      { name: 'Tiramisu Pancakes', nameIt: 'Pancakes al Tiramisù', price: '€8.00', description: 'Fluffy pancakes, mascarpone, coffee syrup, cocoa', descriptionIt: 'Pancakes soffici, mascarpone, sciroppo al caffè, cacao', dietary: [] },
      { name: 'Pistachio Pancakes', nameIt: 'Pancakes al Pistacchio', price: '€9.00', description: 'Pistachio cream, fresh berries, whipped cream', descriptionIt: 'Crema di pistacchio, frutti di bosco freschi, panna montata', dietary: ['nuts'] },
      { name: 'Classic Pancakes', nameIt: 'Pancakes Classici', price: '€7.00', description: 'Maple syrup, butter', descriptionIt: 'Sciroppo d\'acero, burro', dietary: ['vegetarian'] },
      { name: 'Nutella Pancakes', nameIt: 'Pancakes alla Nutella', price: '€8.00', description: 'Nutella, banana, hazelnuts', descriptionIt: 'Nutella, banana, nocciole', dietary: ['nuts'] },
    ],
    paninis: [
      { name: 'Florentina Panini', nameIt: 'Panino Fiorentino', price: '€7.50', description: 'Prosciutto, mozzarella, tomato, basil', descriptionIt: 'Prosciutto, mozzarella, pomodoro, basilico', dietary: [] },
      { name: 'Caprese Panini', nameIt: 'Panino Caprese', price: '€6.50', description: 'Fresh mozzarella, tomato, basil, balsamic', descriptionIt: 'Mozzarella fresca, pomodoro, basilico, balsamico', dietary: ['vegetarian'] },
      { name: 'Tuna Panini', nameIt: 'Panino al Tonno', price: '€7.00', description: 'Tuna, lettuce, tomato, mayo', descriptionIt: 'Tonno, lattuga, pomodoro, maionese', dietary: [] },
      { name: 'Vegetarian Panini', nameIt: 'Panino Vegetariano', price: '€6.50', description: 'Grilled vegetables, pesto, mozzarella', descriptionIt: 'Verdure grigliate, pesto, mozzarella', dietary: ['vegetarian', 'nuts'] },
    ],
    bagels: [
      { name: 'Smoked Salmon Bagel', nameIt: 'Bagel al Salmone Affumicato', price: '€8.50', description: 'Cream cheese, salmon, capers, red onion', descriptionIt: 'Formaggio cremoso, salmone, capperi, cipolla rossa', dietary: [] },
      { name: 'Classic Cream Cheese Bagel', nameIt: 'Bagel Classico', price: '€5.00', dietary: ['vegetarian'] },
      { name: 'Avocado Bagel', nameIt: 'Bagel all\'Avocado', price: '€7.00', description: 'Avocado, tomato, arugula', descriptionIt: 'Avocado, pomodoro, rucola', dietary: ['vegetarian'] },
    ],
    cold: [
      { name: 'Moka Iced Coffee', nameIt: 'Moka Freddo', price: '€4.50', dietary: [] },
      { name: 'Iced Latte', nameIt: 'Latte Freddo', price: '€4.00', dietary: [] },
      { name: 'Cold Brew', nameIt: 'Cold Brew', price: '€4.00', dietary: [] },
      { name: 'Iced Cappuccino', nameIt: 'Cappuccino Freddo', price: '€4.00', dietary: [] },
    ],
    juices: [
      { name: 'Fresh Orange Juice', nameIt: 'Succo d\'Arancia Fresco', price: '€4.00', dietary: ['vegetarian'] },
      { name: 'Fresh Grapefruit Juice', nameIt: 'Succo di Pompelmo Fresco', price: '€4.00', dietary: ['vegetarian'] },
      { name: 'Green Smoothie', nameIt: 'Frullato Verde', price: '€5.50', description: 'Spinach, apple, banana, ginger', descriptionIt: 'Spinaci, mela, banana, zenzero', dietary: ['vegetarian'] },
      { name: 'Berry Smoothie', nameIt: 'Frullato ai Frutti di Bosco', price: '€5.50', description: 'Mixed berries, yogurt, honey', descriptionIt: 'Frutti di bosco misti, yogurt, miele', dietary: ['vegetarian'] },
    ],
    tea: [
      { name: 'English Breakfast', nameIt: 'English Breakfast', price: '€3.00', dietary: ['vegetarian'] },
      { name: 'Earl Grey', nameIt: 'Earl Grey', price: '€3.00', dietary: ['vegetarian'] },
      { name: 'Chamomile', nameIt: 'Camomilla', price: '€3.00', dietary: ['vegetarian'] },
      { name: 'Green Tea', nameIt: 'Tè Verde', price: '€3.00', dietary: ['vegetarian'] },
      { name: 'Peppermint', nameIt: 'Menta Piperita', price: '€3.00', dietary: ['vegetarian'] },
    ],
  };

  const categories = [
    { id: 'coffee', label: t('menu.coffee'), icon: '☕' },
    { id: 'breakfast', label: t('menu.breakfast'), icon: '🍳' },
    { id: 'pastries', label: t('menu.pastries'), icon: '🥐' },
    { id: 'pancakes', label: t('menu.pancakes'), icon: '🥞' },
    { id: 'paninis', label: t('menu.paninis'), icon: '🥪' },
    { id: 'bagels', label: t('menu.bagels'), icon: '🥯' },
    { id: 'cold', label: t('menu.cold'), icon: '🧊' },
    { id: 'juices', label: t('menu.juices'), icon: '🍊' },
    { id: 'tea', label: t('menu.tea'), icon: '🍵' },
  ];

  const getDietaryIcon = (type: string) => {
    switch (type) {
      case 'vegetarian':
        return <Leaf className="w-4 h-4 text-green-600" />;
      case 'nuts':
        return <Nut className="w-4 h-4 text-amber-600" />;
      case 'glutenFree':
        return <Wheat className="w-4 h-4 text-blue-600" />;
      default:
        return null;
    }
  };

  const getDietaryLabel = (type: string) => {
    switch (type) {
      case 'vegetarian':
        return t('menu.vegetarian');
      case 'nuts':
        return t('menu.nuts');
      case 'glutenFree':
        return t('menu.glutenFree');
      default:
        return '';
    }
  };

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative py-24 bg-gradient-to-br from-[var(--espresso)] to-[var(--dark-roast)] text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img
            src="https://images.unsplash.com/photo-1447933601403-0c6688de566e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2ZmZWUlMjBiZWFucyUyMHJvYXN0ZWQlMjBlc3ByZXNzb3xlbnwxfHx8fDE3ODA3NTk2MDN8MA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Coffee beans"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <h1 className="heading-font text-5xl md:text-6xl mb-4">
            {t('menu.title')}
          </h1>
          <p className="text-xl text-white/90 mb-8">
            {t('menu.subtitle')}
          </p>
          <Button className="bg-[var(--golden)] hover:bg-[var(--golden)]/90 text-[var(--dark-roast)]">
            <Download className="mr-2 w-4 h-4" />
            {t('menu.download')}
          </Button>
        </div>
      </section>

      {/* Menu Content */}
      <section className="py-16 container mx-auto px-4">
        <Tabs defaultValue="coffee" className="w-full">
          <TabsList className="grid grid-cols-3 lg:grid-cols-9 gap-2 mb-12 h-auto bg-transparent">
            {categories.map((category) => (
              <TabsTrigger
                key={category.id}
                value={category.id}
                className="data-[state=active]:bg-[var(--terracotta)] data-[state=active]:text-white py-3 px-4"
              >
                <span className="mr-2">{category.icon}</span>
                <span className="hidden sm:inline">{category.label}</span>
              </TabsTrigger>
            ))}
          </TabsList>

          {categories.map((category) => (
            <TabsContent key={category.id} value={category.id}>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {menuData[category.id as keyof typeof menuData].map((item: any, index: number) => (
                  <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
                    <div className="flex justify-between items-start mb-3">
                      <h3 className="heading-font text-xl text-[var(--espresso)]">
                        {language === 'it' && item.nameIt ? item.nameIt : item.name}
                      </h3>
                      <span className="text-lg font-semibold text-[var(--terracotta)]">
                        {item.price}
                      </span>
                    </div>
                    {item.description && (
                      <p className="text-sm text-[var(--espresso)]/70 mb-3">
                        {language === 'it' && item.descriptionIt ? item.descriptionIt : item.description}
                      </p>
                    )}
                    {item.dietary && item.dietary.length > 0 && (
                      <div className="flex flex-wrap gap-2 mt-3">
                        {item.dietary.map((diet: string) => (
                          <Badge
                            key={diet}
                            variant="outline"
                            className="flex items-center gap-1"
                          >
                            {getDietaryIcon(diet)}
                            <span className="text-xs">{getDietaryLabel(diet)}</span>
                          </Badge>
                        ))}
                      </div>
                    )}
                  </Card>
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>

        {/* Dietary Legend */}
        <div className="mt-16 p-6 bg-white rounded-lg border border-[var(--espresso)]/10">
          <h3 className="heading-font text-xl text-[var(--espresso)] mb-4">
            {language === 'it' ? 'Informazioni Dietetiche' : 'Dietary Information'}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex items-center gap-3">
              <Leaf className="w-5 h-5 text-green-600" />
              <span className="text-sm text-[var(--espresso)]">{t('menu.vegetarian')}</span>
            </div>
            <div className="flex items-center gap-3">
              <Nut className="w-5 h-5 text-amber-600" />
              <span className="text-sm text-[var(--espresso)]">{t('menu.nuts')}</span>
            </div>
            <div className="flex items-center gap-3">
              <Wheat className="w-5 h-5 text-blue-600" />
              <span className="text-sm text-[var(--espresso)]">{t('menu.glutenFree')}</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
