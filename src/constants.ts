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
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBApeI9NeQKjmdiOQuyGULKP8efzasffTZbbKWy63dvik37mop7OFgWghAR1-TOVBs5KPS6aL0K9FwR50PYi7r_G6wM45i7VaeUqxluGMVaDjZkw8egFINSr5TNGki1R_wnRq66GqXYRUEP-Pp166_tXoXfwUQySHKp4mRpx_qt4tOzgiZiQ0fv0ibslVb9TroCympD7KHU-iFXA0JRkbl2ndou_GaKYDfTvaw8iw-as2eNXGlX38akwv76PplebsKjlUDMDgr6Bg',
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
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBMFBgINYlj8bmQU_XuUvDZV_IzRI52ISBv_hpVXgDKqIX1MWnCljbyFn3EObJ5djKAT5GFyZxyxUO-014OcEHF02uiX_Wlw36Qyonux5jy0LcH3KJ4Mla3ddB5hgddIriDZgIamhspeCTiQj6eeuA6lPoVoniWiAHJMt9pUyiksjbkhIDiXYu2sQQm2kJtBHwiNXiU6bLpRJbCONmX4IdALIhfhieqWrphFqZsNBrKMfijFfXUhN1AMaZIHwbUCMQCkGcnS2QXsQ',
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
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuALZkxQyBstKR_mLoHObQV_Nzbsu9iwm-PNkZvrJTHr3icdmFC7ZVjzJ6naHrBndLR296SnLaiPQdidCbTFhvIRT-MLcMO3CeLi5Sp75jKaUhxd4je_9ZYg3ltKCqAw4irYhYoy9cmR1slY1-wFAcDwNlRbi4mTAKIHQNG7dcCQMD4sH4v0Nyd39x4TUhuUZBDbA25vIGMakxShL0Hu1WaCCQdH9Q7oAV6i_yIQukiMy9ZRcfkbbCNePuAlr8XbpC1rfZmqSxnDlA',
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
    name: 'Sea Garden Crudo',
    price: '28.',
    description: 'Wild-caught scallops, yuzu pearls, and house-infused chili oil.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBApeI9NeQKjmdiOQuyGULKP8efzasffTZbbKWy63dvik37mop7OFgWghAR1-TOVBs5KPS6aL0K9FwR50PYi7r_G6wM45i7VaeUqxluGMVaDjZkw8egFINSr5TNGki1R_wnRq66GqXYRUEP-Pp166_tXoXfwUQySHKp4mRpx_qt4tOzgiZiQ0fv0ibslVb9TroCympD7KHU-iFXA0JRkbl2ndou_GaKYDfTvaw8iw-as2eNXGlX38akwv76PplebsKjlUDMDgr6Bg',
    category: 'appetizer'
  },
  {
    id: '2',
    name: 'A5 Wagyu Reserve',
    price: '115.',
    description: 'Malt-glazed ribeye, truffle-infused parsnip purée, and smoked carrots.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAdnp-qm5UKCSr7fOlX0q05dXbz4BuO_isu7vPb0hMvFJn1wFC6kyQxbKT1FuIASqm7Apf5LDhEkuDnUIqCQnu6TjTDoVdLWDj2LhuJXXf5CgjHp1U6Hf7yf-aqsjyuY3raecgyHaVXf5XEs2WCOG9aJus6bICZBG-SCpUke_mj59Oaz16nfB9qb2hFVICUhxE2TXucW3QNBveVK7W1kHL9qKG5VLi5rDM-cfYX68w1JXdrasKEHMJmeaLAD8TPtGIaccYvKqngwg',
    category: 'main'
  },
  {
    id: '3',
    name: 'Saffron Sea Bass',
    price: '64.',
    description: 'Line-caught bass, carnaroli saffron rice, and champagne velouté.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCIch5UpAvM78RGYYfwGz6_X6RzrSQ5rOOFHyxrtY9CioOUAzXI3lUUTcICmtXXFDz4mh8Rgx3mn27gf5le4M8CWe4DtGJLu3pQ4y0g_X73jhINj4Bp_Qd2Kvhhn10PqhqxrYfsNzkiIz2ZxZeQEu0irwpiIjHgn0ztBn-1PO8p5gouetH9bcKl3zFCtFSS1YvCAs7Mwwp95CGwsU4iTXw2qu8GBti7V-iSaaaa3CF5egcqeSE0t7GsgAtfbvHIvDZAVyVhoi7D0Q',
    category: 'main'
  },
  {
    id: '4',
    name: 'Gilded Cacao Dome',
    price: '22.',
    description: '70% dark chocolate shell, salted caramel heart, and gold leaf.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCW2BlKPpZXP3tr_YN-4ztyLeGxf9IseOznsaHM3J2I9QobOajzKmrR7-cS5I1X4bc8k3hDhPVkjrM54fDNO1hLYugG0qEORiLHVAe4BgbWncEU-xkaFgsTnmEYVQQcygKh0P3lRTBBlcKwsVegZWKSt874nZ4vqvKYdNTf7u-LggU-PK7ST4ByiYqmc4491CC2LFQdjsQvensT1TikAIzQBQqeCLBPEP_DPwed9fd9w07DSykrgkxxMK6HeiNHXMGgv-42Z3BYrQ',
    category: 'dessert'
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
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAavgWVq1ye3o_lW2MIL19WelilG0-phleXld39_mMCCOmLvTvQc2AgzhuyUObeA-n6wOKl6B_cjCdXiTsSLJFakyap3XR2SZM6BSu9ATkfX_mEdllrF5OJAoROQ9fvN-fbhhU_q8tSnfaFxecxwJnc4ugFmzf0VmCOpjWdf-SrR7lBrBTOY7c1wDlttmwsyd474w--BYTZQdnwdRgQeNFGsuYLfYnTu-cOW01kz-2llI4oAveA2GstCJ021C08zVG38AN_h9AQDg',
    category: 'main'
  },
  {
    id: '8',
    name: 'Glazed Sea Bass',
    price: '58.',
    description: 'Wild-caught bass, lemongrass dashi, fermented radish, and sea beans.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDY0oMqXW1GFtVPdEI4OvXfyTcy8Pj_HDySm9O3EOHpZ2a1VuLCjFPhllvKgFuECifbT0E8XrlSeFpycEI2T7SKuUGnsX8BwhGF2aEKIse0tQrtFnxhAi3WamNaW2GBkCeQ3BTnFATajGqHUmVAy62v7GPhHboI2czXAXBy4BG4rjwt8RjEOfD8wjeiqCMQSqhtrnjwa535H6ONm45cud5-inYcJGGvxn39UZdRv5wwQNndC-I3uSPHA5A3IIATTdy9-xgQE-wt9w',
    category: 'main'
  },
  {
    id: '9',
    name: 'Wild Boar Pappardelle',
    price: '46.',
    description: 'Hand-cut pasta, 12-hour braised ragu, pecorino toscano, and juniper berries.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBTw8Gq2v7srzs43D7YRu-9lv-16D9vCSVu4cjQdjyMLH2eAC2VQyyNAR1v5-cCDvsBuTFCb_ynLrOFAV9vNhhR8IDLNL6D8LWeKtfP-XSVYC6I81XRQ9BH-No6yCB_S9jo_HkwnG0CY4-k7oXa4tyzYhJ61OdtucrpRcZ8vZVNFYVtgR-I8OuzTcp_cukBNwz3NmcpVWJhpc9Zk1DDMr1RQ45xHFbcuSw_w_4ImsimankXEMUhXIalJxWjakOKBN9ZoMi70KZWhg',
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
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDH6nm7HWckQOjFhkfCCCytHsAwbvJbOggqHYtmNWKbD8EI-mQY8igw_SlBShvyR54kfsT_9wVgrG-soqbvx0US85NHyiQ_hIwemj-e78z_-91ZOrYs8_GPa_TGCJMTuLFpqkXiJaiV6HiOXLt3Qz8D93ow6UDEyPdK2lWuRpBJHGpQIgtEoRZDdMbst6yUo3QNg2skf1HnbjQ_0FxjeHmBWCjmwSMuS8q8j8bUyHt4Jba_ORqo6N5cYxWS85hzD9363tykpD2u6A',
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
