export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  author: string;
  image: string;
  category: string;
}

export const BLOG_POSTS: BlogPost[] = [
  {
    id: '1',
    title: 'The Art of the Seasonal Harvest',
    excerpt: 'Exploring the delicate balance of flavors in our new spring degustation menu, sourced from local artisanal farms.',
    content: `
      <p>In the heart of our kitchen, the change of seasons is more than just a calendar event; it's a profound shift in our culinary DNA. As the frost recedes and the first green shoots emerge, our focus turns to the delicate, vibrant flavors of spring.</p>
      <p>This season, we've partnered with three local artisanal farms—Green Valley Organics, Stone Creek Poultry, and The Heirloom Seed Project—to bring you a degustation menu that is a true reflection of our terroir.</p>
      <h3>The Philosophy of Freshness</h3>
      <p>Our spring menu is built around the concept of "immediate gastronomy." This means that the time between harvest and plate is measured in hours, not days. The snap of a fresh pea, the earthy sweetness of a young radish, and the subtle fragrance of wild ramps are all preserved through minimal intervention and precise technique.</p>
      <p>One of the highlights of the new menu is our "Spring Meadow" course. It features a selection of micro-greens and edible flowers, served with a light buttermilk dressing and a "soil" made from dehydrated rye bread and toasted seeds. It's a dish that literally tastes like a morning in the garden.</p>
      <h3>Sustainable Partnerships</h3>
      <p>Sustainability isn't just a buzzword for us; it's a commitment to the future of food. By working directly with small-scale producers, we ensure that our ingredients are grown with respect for the land and the animals. This close relationship also allows us to influence the growing process, requesting specific varieties of vegetables that offer the unique flavor profiles we seek.</p>
      <p>We invite you to join us this month to experience the Art of the Seasonal Harvest. It's a celebration of renewal, a tribute to our local producers, and a journey through the very best that spring has to offer.</p>
    `,
    date: 'March 15, 2026',
    author: 'Chef Julian Vane',
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=1000',
    category: 'Culinary'
  },
  {
    id: '2',
    title: 'Vintage Selection: The 2018 Napa Valley Reserve',
    excerpt: 'A deep dive into our latest cellar acquisition and the unique terroir that defines this exceptional vintage.',
    content: `
      <p>The 2018 vintage in Napa Valley is widely regarded as one of the most balanced and expressive in recent memory. After a series of challenging years, the 2018 growing season provided near-perfect conditions: a cool spring, a steady summer, and a long, dry autumn.</p>
      <p>We are thrilled to announce that we have secured a limited allocation of the 2018 Napa Valley Reserve from one of the region's most prestigious estates. This wine is a masterpiece of structure, elegance, and sense of place.</p>
      <h3>The Terroir of 2018</h3>
      <p>What makes the 2018 vintage so special is its "transparency." The wines don't just taste like Cabernet Sauvignon; they taste like the specific hillside or valley floor where the grapes were grown. The long hang-time allowed for full phenolic ripeness without excessive sugar accumulation, resulting in wines with moderate alcohol and vibrant acidity.</p>
      <p>Our 2018 Reserve shows classic notes of blackcurrant, graphite, and dried herbs, underpinned by a fine-grained tannic structure that promises decades of longevity. On the palate, it is expansive yet focused, with a persistent finish that echoes with dark fruit and subtle spice.</p>
      <h3>The Perfect Pairing</h3>
      <p>To celebrate this acquisition, our culinary team has developed a special pairing: the 2018 Reserve served alongside our 45-day dry-aged Signature Filet. The wine's acidity cuts through the richness of the beef, while its dark fruit notes complement the savory depth of the red wine reduction.</p>
      <p>Whether you are a seasoned collector or a curious enthusiast, we invite you to experience this exceptional vintage. It is a testament to the power of terroir and the artistry of the winemaker.</p>
    `,
    date: 'March 10, 2026',
    author: 'Sommelier Elena Rossi',
    image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&q=80&w=1000',
    category: 'Wine'
  },
  {
    id: '3',
    title: 'Designing the Sanctuary: Aesthetics of Dining',
    excerpt: 'How we curated our interior space to complement the sensory experience of our gastronomy.',
    content: `
      <p>At L'Artiste, we believe that the environment in which you dine is as important as the food on your plate. Our goal was to create a "sanctuary"—a space that feels both intimate and expansive, modern and timeless.</p>
      <p>The design of our dining room was a multi-year collaboration between our founders and the award-winning architectural firm, Studio Lumen. Every element, from the lighting to the acoustics, was carefully considered to enhance the sensory experience of our gastronomy.</p>
      <h3>The Palette of Calm</h3>
      <p>We chose a palette of natural materials and muted tones: reclaimed oak, hand-burnished plaster, and deep emerald velvet. These materials provide a tactile richness that grounds the space, while the neutral colors allow the vibrant colors of our dishes to take center stage.</p>
      <p>The lighting is perhaps the most critical component of our design. We avoided harsh overhead lights in favor of a layered approach: subtle cove lighting to define the architecture, and focused pin-spots to illuminate each table. This creates a "candlelit" effect that feels warm and inviting, even in the middle of the city.</p>
      <h3>Acoustic Intimacy</h3>
      <p>Dining should be a conversation, not a competition with background noise. We worked with acoustic engineers to ensure that the dining room is a place of quiet sophistication. Sound-absorbing panels are hidden behind the plaster walls, and the custom-designed furniture is upholstered in fabrics that minimize echo.</p>
      <p>The result is a space where you can hear the clink of a glass and the soft murmur of conversation, but never the roar of the street outside. It is a place to slow down, to focus, and to truly savor the moment.</p>
    `,
    date: 'March 05, 2026',
    author: 'Marcus Thorne',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=1000',
    category: 'Design'
  }
];

export interface MenuItem {
  id: string;
  name: string;
  price: string;
  description: string;
  image?: string;
  category: 'appetizer' | 'main' | 'side' | 'drink' | 'dessert';
}

export const MENU_ITEMS: MenuItem[] = [
  {
    id: '1',
    name: 'Signature Truffle Burger',
    price: '32.',
    description: 'Dry-aged wagyu beef, black truffle aioli, aged gruyère, and caramelized onions on a toasted brioche bun.',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=1000',
    category: 'main'
  },
  {
    id: '2',
    name: 'The Artisan Burger',
    price: '28.',
    description: 'Grass-fed beef, heritage bacon, sharp cheddar, heirloom tomato, and house-made pickles.',
    image: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?auto=format&fit=crop&q=80&w=1000',
    category: 'main'
  },
  {
    id: '3',
    name: 'Smoked Bourbon Burger',
    price: '30.',
    description: 'Bourbon-glazed patty, smoked provolone, crispy shallots, and roasted garlic confit.',
    image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&q=80&w=1000',
    category: 'main'
  },
  {
    id: '4',
    name: 'Wagyu Gold Burger',
    price: '45.',
    description: 'Premium A5 wagyu, edible gold leaf, foie gras mousse, and balsamic reduction.',
    image: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&q=80&w=1000',
    category: 'main'
  },
  {
    id: '5',
    name: 'Truffle Arancini',
    price: '24.',
    description: 'Wild mushroom risotto, black truffle essence, aged parmesan crust, and saffron aioli.',
    category: 'appetizer'
  },
  {
    id: '6',
    name: 'Wagyu Carpaccio',
    price: '34.',
    description: 'Grade A5 wagyu, caper berries, horseradish cream, and cured egg yolk shavings.',
    category: 'appetizer'
  },
  {
    id: '7',
    name: 'Signature Filet',
    price: '65.',
    description: '45-day dry-aged beef, marrow butter, red wine reduction, and smoked potato pavé.',
    image: 'https://images.unsplash.com/photo-1546241072-48010ad28c2c?auto=format&fit=crop&q=80&w=1000',
    category: 'main'
  },
  {
    id: '8',
    name: 'Glazed Sea Bass',
    price: '58.',
    description: 'Wild-caught bass, lemongrass dashi, fermented radish, and sea beans.',
    image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&q=80&w=1000',
    category: 'main'
  },
  {
    id: '9',
    name: 'Wild Boar Pappardelle',
    price: '46.',
    description: 'Hand-cut pasta, 12-hour braised ragu, pecorino toscano, and juniper berries.',
    image: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&q=80&w=1000',
    category: 'main'
  },
  {
    id: '10',
    name: 'Duck Fat Fries',
    price: '16.',
    description: 'Rosemary salt, truffle mayo.',
    category: 'side'
  },
  {
    id: '11',
    name: 'Honey Glazed Carrots',
    price: '14.',
    description: 'Thyme, toasted pistachios, labneh.',
    category: 'side'
  },
  {
    id: '12',
    name: 'Lobster Mac & Cheese',
    price: '28.',
    description: 'Five-cheese blend, fresh maine lobster.',
    category: 'side'
  },
  {
    id: '13',
    name: 'The Alchemist',
    price: '22.',
    description: 'Smoked bourbon, maple, orange bitters.',
    category: 'drink'
  },
  {
    id: '14',
    name: 'Crystal Margarita',
    price: '20.',
    description: 'Clarified lime, agave, black salt rim.',
    category: 'drink'
  },
  {
    id: '15',
    name: 'Artisan Vintage Red',
    price: '26/110.',
    description: '2018 Cabernet Sauvignon, Napa Valley.',
    category: 'drink'
  },
  {
    id: '16',
    name: 'Valrhona Tart',
    price: '22.',
    description: '70% dark chocolate, gold leaf, sea salt caramel, and hazelnut praline.',
    image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&q=80&w=1000',
    category: 'dessert'
  },
  {
    id: '17',
    name: 'Yuzu Soufflé',
    price: '24.',
    description: 'Baked to order, white chocolate snow, and ginger-infused cream.',
    category: 'dessert'
  }
];
