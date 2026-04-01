import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Star } from 'lucide-react';
import { MENU_ITEMS } from '../constants';
import { Link } from 'react-router-dom';

export const Home = () => {
  const highlights = MENU_ITEMS.filter(item => item.image).slice(0, 4);

  return (
    <div className="overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            alt="Signature Dish" 
            className="w-full h-full object-cover" 
            src="https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80&w=2074"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-on-surface/60 via-on-surface/20 to-transparent"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-8 w-full">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <span className="text-primary-fixed-dim font-label font-bold tracking-[0.2em] uppercase text-sm mb-4 block">
              Michelin Starred Experience
            </span>
            <h1 className="font-headline text-6xl md:text-8xl text-white mb-8 leading-[1.1] tracking-tight italic">
              Poetry on <br/><span className="not-italic">a Plate.</span>
            </h1>
            <p className="text-surface-container-low text-xl mb-12 font-light leading-relaxed max-w-lg">
              Experience the harmonious intersection of seasonal alchemy and avant-garde technique in the heart of the city.
            </p>
            <div className="flex flex-wrap gap-6">
              <Link 
                to="/reservations"
                className="bg-primary hover:bg-primary-container text-on-primary px-10 py-5 rounded-lg font-label font-bold text-lg transition-all transform active:scale-95 shadow-xl shadow-primary/20"
              >
                Reserve a Table
              </Link>
              <Link 
                to="/menu"
                className="bg-transparent border border-white/30 text-white px-10 py-5 rounded-lg font-label font-bold text-lg hover:bg-white/10 transition-all"
              >
                View Tasting Menu
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Seasonal Highlights */}
      <section className="py-32 bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center mb-20">
            <span className="text-primary font-label font-bold tracking-[0.25em] uppercase text-sm mb-4 block">Curated Selection</span>
            <h2 className="font-headline text-6xl text-on-surface italic text-balance">Seasonal Highlights</h2>
            <div className="w-24 h-1 bg-primary mx-auto mt-6"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {highlights.map((item) => (
              <motion.div 
                key={item.id}
                whileHover={{ y: -12, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="group relative bg-white/60 backdrop-blur-sm p-6 rounded-[2rem] shadow-xl shadow-emerald-900/5 border border-white/40 hover:shadow-2xl hover:shadow-primary/10 transition-all duration-500"
              >
                <div className="aspect-square rounded-3xl overflow-hidden mb-6 relative">
                  <img 
                    alt={item.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 ease-out" 
                    src={item.image}
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </div>
                <div className="flex justify-between items-baseline mb-3">
                  <h3 className="font-headline text-xl text-on-surface group-hover:text-primary transition-colors duration-300 italic">{item.name}</h3>
                  <span className="text-primary font-label font-bold text-lg">£{item.price}</span>
                </div>
                <p className="text-secondary font-light text-sm leading-relaxed mb-4 line-clamp-2">{item.description}</p>
                <div className="pt-4 border-t border-outline-variant/10 flex items-center justify-between">
                  <span className="text-[10px] font-label uppercase tracking-widest text-primary/60">Signature Selection</span>
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all duration-300">
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          
          <div className="mt-20 text-center">
            <Link 
              to="/menu"
              className="inline-flex items-center gap-3 text-primary font-label font-extrabold uppercase tracking-widest text-sm hover:gap-5 transition-all"
            >
              Explore the Full Tasting Experience
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-32 bg-surface">
        <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 md:grid-cols-12 gap-16 items-center">
          <div className="md:col-span-5 relative">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="aspect-[4/5] rounded-xl overflow-hidden floating-plate border-[12px] border-surface-container-lowest"
            >
              <img 
                alt="Chef in Action" 
                className="w-full h-full object-cover" 
                src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&q=80&w=1000"
                referrerPolicy="no-referrer"
              />
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="absolute -bottom-12 -right-12 w-64 h-64 rounded-full overflow-hidden border-8 border-surface floating-plate hidden lg:block"
            >
              <img 
                alt="Fresh Ingredients" 
                className="w-full h-full object-cover" 
                src="https://images.unsplash.com/photo-1542831371-29b0f74f9713?auto=format&fit=crop&q=80&w=1000"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </div>
          
          <div className="md:col-span-7">
            <span className="text-primary font-label font-bold tracking-[0.2em] uppercase text-sm mb-4 block">Our Story</span>
            <h2 className="font-headline text-5xl md:text-6xl text-on-surface mb-8 leading-tight">
              The Art of <br/><span className="text-primary italic">Conscious Gastronomy</span>
            </h2>
            <div className="space-y-6 text-on-surface-variant text-lg font-light leading-relaxed max-w-xl">
              <p>At L'Artiste, we believe that dining is a multisensory journey. Our philosophy is rooted in the deep respect for terroir and the quiet sophistication of seasonal transformation.</p>
              <p>Every ingredient is sourced from artisanal producers who share our commitment to sustainability and soul. We curate moments of pure, unadulterated flavor.</p>
            </div>
            <div className="mt-12 grid grid-cols-2 gap-8">
              <div className="space-y-3">
                <span className="block text-4xl font-headline text-primary-fixed-dim italic">01</span>
                <h4 className="text-xl font-headline font-bold text-on-surface">Heritage Sourcing</h4>
                <p className="text-sm text-secondary font-light">Forging bonds with local farmers to bring the field's freshest bounty to your table.</p>
              </div>
              <div className="space-y-3">
                <span className="block text-4xl font-headline text-primary-fixed-dim italic">02</span>
                <h4 className="text-xl font-headline font-bold text-on-surface">Modern Technique</h4>
                <p className="text-sm text-secondary font-light">Utilizing molecular innovation to elevate traditional recipes into contemporary masterpieces.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="py-32 bg-surface overflow-hidden">
        <div className="max-w-7xl mx-auto px-8 relative">
          <span className="absolute -top-10 -left-10 text-[15rem] font-headline text-primary-container/10 leading-none select-none">“</span>
          <div className="max-w-4xl mx-auto text-center relative z-10">
            <div className="mb-12 flex justify-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-6 h-6 text-primary fill-primary" />
              ))}
            </div>
            <blockquote className="font-headline text-3xl md:text-5xl text-on-surface italic leading-relaxed text-balance mb-12">
              "An absolute symphony of flavors. The attention to detail in every course rivals the world's most prestigious kitchens. Truly a landmark of gastronomy."
            </blockquote>
            <cite className="not-italic">
              <span className="block font-label font-extrabold uppercase tracking-widest text-xs text-on-surface mb-2">Julianne De Villier</span>
              <span className="text-primary font-label text-sm italic">Epicurean Magazine</span>
            </cite>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-24 bg-surface-container-low px-8">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-primary font-label font-bold tracking-[0.25em] uppercase text-xs mb-4 block">Newsletter</span>
            <h2 className="font-headline text-4xl md:text-5xl text-on-surface mb-6 italic">Join the <span className="not-italic">Inner Circle</span></h2>
            <p className="text-secondary font-body mb-10 text-lg">Receive exclusive invitations to tasting events and seasonal menu previews.</p>
            <form className="flex flex-col sm:flex-row gap-4" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Your email address" 
                className="flex-grow bg-white border border-outline-variant/30 px-6 py-4 rounded-lg outline-none focus:border-primary transition-colors font-body"
                required
              />
              <button className="bg-primary text-on-primary px-10 py-4 rounded-lg font-label font-bold uppercase tracking-widest text-xs hover:bg-primary-container transition-all shadow-lg shadow-primary/20">
                Subscribe
              </button>
            </form>
          </motion.div>
        </div>
      </section>
    </div>
  );
};
