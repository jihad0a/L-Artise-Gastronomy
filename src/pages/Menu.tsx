import React from 'react';
import { motion } from 'motion/react';
import { MENU_ITEMS } from '../constants';
import { Utensils, Coffee, Wine, ArrowRight } from 'lucide-react';
import { cn } from '../lib/utils';

export const Menu = () => {
  const categories = [
    { id: 'appetizers', name: 'Appetizers', type: 'appetizer' },
    { id: 'main-courses', name: 'Main Event', type: 'main' },
    { id: 'sides', name: 'Accompaniments', type: 'side' },
    { id: 'drinks', name: 'Libations', type: 'drink' },
    { id: 'desserts', name: 'A Grand Finale', type: 'dessert' },
  ];

  return (
    <main className="pt-32 pb-20">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-8 mb-24 flex flex-col md:flex-row items-center gap-16">
        <div className="flex-1 space-y-6">
          <span className="text-primary font-label font-bold tracking-[0.2em] uppercase text-sm">Experience Artistry</span>
          <h1 className="text-6xl md:text-8xl font-headline leading-[1.1] text-on-surface tracking-tight italic">
            The Culinary <br/>Collection
          </h1>
          <p className="text-lg text-secondary max-w-md font-light leading-relaxed">
            A curated selection of seasonal flavors, where every dish is a canvas and every ingredient a deliberate stroke of genius.
          </p>
        </div>
        <div className="flex-1 relative">
          <div className="w-full h-[600px] rounded-full overflow-hidden floating-plate border-[12px] border-surface-container-lowest">
            <img 
              className="w-full h-full object-cover" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuANir0k0NHbX2yvZgaZ-BPDVMm6alW--KD9Pv0csQiSoH9muYwvdj89sgpbGX9PXX472pAimQWdMAH_HWsNjfB6fbIb69XGQuZNYl1Qyta9Fb1AADJxLYAF_3vkQVlnH9VBHReebVb3MPC-1aAinfW-gLwVDtmjnUOlntvGhHBOTcp4bJUg3T-45V1nmIoPnjDXMn4h0TDFvcVdVqJdkXiHY324Cgqrej3QiHQvC20tlROF36LHU7jfsZnkso4Xi3DAcuuq9EoPIA"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="absolute -bottom-10 -left-10 w-48 h-48 rounded-full overflow-hidden border-8 border-surface floating-plate">
            <img 
              className="w-full h-full object-cover" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBnmNSAdHYAMIQ61li-apl6JyBlmiyrkHi-XrjS-4077PazUgwl1XDfklY1JeAedzp5sootw99X_BsS2o0sbRVpIYKnGqTrCBFgmaSCQc2dhBuU-9xt1PtjKP8j62AxQ4TTSCILnRV1oLyY9Ae3sLkTR7NFN1JSWhn76JOEEi7mGpNgkHj3Gv9y76kUizY6Ihj1RK1-xxia_L2Dr1ZLgGx81FLRTP2PL2G1lNgyzivyUci7SEvNhNte0TQiPsznY1Hn26NmbJZ8wQ"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>

      {/* Category Navigation */}
      <div className="sticky top-[88px] z-40 bg-surface/90 backdrop-blur-md border-y border-outline-variant/10 py-4 mb-20">
        <div className="max-w-7xl mx-auto px-8 flex justify-center flex-wrap gap-6 md:gap-16">
          {categories.map(cat => (
            <a 
              key={cat.id}
              href={`#${cat.id}`} 
              className="font-label text-[10px] md:text-xs font-extrabold uppercase tracking-widest text-secondary hover:text-primary transition-colors"
            >
              {cat.name}
            </a>
          ))}
        </div>
      </div>

      {/* Menu Content */}
      <div className="max-w-7xl mx-auto px-8 space-y-32">
        {categories.map((cat, idx) => {
          const items = MENU_ITEMS.filter(item => item.category === cat.type);
          
          if (cat.id === 'main-courses') {
            return (
              <section key={cat.id} id={cat.id} className="bg-surface-container-low -mx-8 px-8 py-24 rounded-[3rem]">
                <div className="max-w-7xl mx-auto">
                  <div className="text-center mb-20">
                    <h2 className="text-6xl font-headline text-on-surface mb-4 italic">{cat.name}</h2>
                    <div className="w-24 h-1 bg-primary mx-auto"></div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                    {items.map((item, i) => (
                      <motion.div 
                        key={item.id}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        whileHover={{ y: -12, scale: 1.02 }}
                        viewport={{ once: true }}
                        transition={{ 
                          delay: i * 0.1,
                          type: "spring",
                          stiffness: 300,
                          damping: 20
                        }}
                        className={cn(
                          "bg-white/60 backdrop-blur-sm p-8 rounded-[2.5rem] shadow-xl shadow-emerald-900/5 border border-white/40 group hover:shadow-2xl hover:shadow-primary/10 transition-all duration-500",
                          i === 2 ? 'md:mt-24' : i === 1 ? 'md:mt-12' : ''
                        )}
                      >
                        {item.image && (
                          <div className="aspect-square rounded-[2rem] overflow-hidden mb-8 relative">
                            <img 
                              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 ease-out" 
                              src={item.image}
                              referrerPolicy="no-referrer"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                          </div>
                        )}
                        <div className="flex justify-between items-baseline mb-4">
                          <h3 className="text-2xl font-headline text-on-surface group-hover:text-primary transition-colors duration-300 italic">{item.name}</h3>
                          <span className="text-primary font-label font-bold text-lg">£{item.price}</span>
                        </div>
                        <p className="text-secondary font-light text-sm leading-relaxed mb-8 line-clamp-3">{item.description}</p>
                        <div className="flex items-center justify-between">
                          <Utensils className="w-5 h-5 text-primary/40 group-hover:text-primary transition-colors duration-300" />
                          <div className="w-10 h-10 rounded-full bg-primary/5 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all duration-300">
                            <ArrowRight className="w-5 h-5" />
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </section>
            );
          }

          if (cat.id === 'desserts') {
            const dessertImg = items.find(i => i.image)?.image;
            return (
              <section key={cat.id} id={cat.id} className="relative py-24">
                <div className="absolute inset-0 bg-surface-container-high -mx-8 rounded-3xl -z-10"></div>
                <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
                  <div className="md:col-span-6">
                    <img 
                      className="w-full h-[500px] object-cover rounded-3xl floating-plate" 
                      src={dessertImg}
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="md:col-span-6 space-y-12">
                    <h2 className="text-6xl font-headline text-on-surface italic">{cat.name}</h2>
                    <div className="space-y-8">
                      {items.map(item => (
                        <div key={item.id} className="group">
                          <div className="flex justify-between items-baseline mb-2">
                            <h3 className="text-2xl font-headline font-bold text-on-surface">{item.name}</h3>
                            <span className="text-primary font-label font-bold">£{item.price}</span>
                          </div>
                          <p className="text-secondary font-light">{item.description}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </section>
            );
          }

          if (cat.id === 'sides' || cat.id === 'drinks') {
            // We'll render these in a grid together if they're adjacent, 
            // but for simplicity let's just render them as standard sections
            return (
              <section key={cat.id} id={cat.id} className="py-12">
                <h2 className="text-4xl font-headline text-on-surface mb-12 border-b border-outline-variant/20 pb-4">{cat.name}</h2>
                <div className="space-y-10">
                  {items.map(item => (
                    <div key={item.id} className="flex justify-between group">
                      <div>
                        <h4 className="text-lg font-headline font-bold text-on-surface">{item.name}</h4>
                        <p className="text-secondary text-sm font-light">{item.description}</p>
                      </div>
                      <span className="text-primary font-label font-semibold">£{item.price}</span>
                    </div>
                  ))}
                </div>
              </section>
            );
          }

          return (
            <section key={cat.id} id={cat.id} className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
              <div className="md:col-span-4 sticky top-48">
                <h2 className="text-5xl font-headline text-on-surface mb-6">{cat.name}</h2>
                <p className="text-secondary font-body leading-relaxed mb-8">
                  {idx === 0 ? 'The opening act. Designed to awaken the palate with sharp textures and delicate balances.' : ''}
                </p>
                <div className="h-px w-20 bg-primary-container"></div>
              </div>
              <div className="md:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-16">
                {items.map((item, i) => (
                  <div key={item.id} className={cn("group", item.image && "sm:row-span-2")}>
                    {item.image && (
                      <img 
                        className="w-full h-64 object-cover rounded-xl mb-6 grayscale hover:grayscale-0 transition-all duration-700" 
                        src={item.image}
                        referrerPolicy="no-referrer"
                      />
                    )}
                    <div className="flex justify-between items-baseline mb-3">
                      <h3 className="text-xl font-headline font-bold text-on-surface group-hover:text-primary transition-colors">{item.name}</h3>
                      <span className="text-primary-fixed-dim font-label font-bold text-sm tracking-tighter">£{item.price}</span>
                    </div>
                    <p className="text-secondary text-sm font-light leading-relaxed">{item.description}</p>
                  </div>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </main>
  );
};
