import React from 'react';
import { motion } from 'motion/react';
import { Calendar, Users, Clock, Utensils, PartyPopper, Info, ArrowRight } from 'lucide-react';

export const Reservations = () => {
  return (
    <main className="relative min-h-screen pt-24">
      <div className="absolute inset-0 z-0">
        <img 
          alt="Restaurant Interior" 
          className="w-full h-full object-cover brightness-75" 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuALZkxQyBstKR_mLoHObQV_Nzbsu9iwm-PNkZvrJTHr3icdmFC7ZVjzJ6naHrBndLR296SnLaiPQdidCbTFhvIRT-MLcMO3CeLi5Sp75jKaUhxd4je_9ZYg3ltKCqAw4irYhYoy9cmR1slY1-wFAcDwNlRbi4mTAKIHQNG7dcCQMD4sH4v0Nyd39x4TUhuUZBDbA25vIGMakxShL0Hu1WaCCQdH9Q7oAV6i_yIQukiMy9ZRcfkbbCNePuAlr8XbpC1rfZmqSxnDlA"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-on-surface/40 to-surface"></div>
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-8 py-20 lg:py-32 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Side */}
        <div className="lg:col-span-5 text-white lg:sticky lg:top-40">
          <motion.h1 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-5xl lg:text-7xl font-headline mb-8 leading-tight tracking-tighter"
          >
            Secure Your <br/> <span className="italic text-primary-fixed-dim">Enchanted</span> Evening
          </motion.h1>
          <p className="text-lg font-body text-surface-container-high mb-12 leading-relaxed max-w-md">
            We invite you to experience a symphony of flavors. Each reservation is a curated journey designed to awaken your senses in our intimate candlelit sanctuary.
          </p>
          <div className="space-y-10 border-l border-outline-variant/30 pl-8">
            <div>
              <h3 className="font-headline text-2xl mb-2">Group Bookings</h3>
              <p className="text-sm font-body text-surface-container-low leading-relaxed">
                For parties of 8 or more, we offer exclusive degustation menus tailored to your celebration. Contact our events concierge.
              </p>
            </div>
            <div>
              <h3 className="font-headline text-2xl mb-2">Private Events</h3>
              <p className="text-sm font-body text-surface-container-low leading-relaxed">
                Our 'Salon Vert' is available for private acquisitions, hosting up to 24 guests for significant milestones and corporate retreats.
              </p>
            </div>
          </div>
        </div>

        {/* Right Side: Form */}
        <div className="lg:col-span-7">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-surface-container-lowest backdrop-blur-xl p-10 lg:p-16 rounded-xl shadow-2xl shadow-on-surface/10 relative overflow-hidden"
          >
            <div className="relative z-10">
              <div className="flex items-center gap-4 mb-10">
                <Utensils className="text-primary w-8 h-8" />
                <h2 className="text-3xl font-headline text-on-surface">Reservation Details</h2>
              </div>
              
              <form className="space-y-10" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  <div className="relative group">
                    <label className="block text-xs font-label uppercase tracking-widest text-secondary mb-3">Preferred Date</label>
                    <div className="flex items-center border-b border-outline-variant/50 focus-within:border-primary transition-all py-2">
                      <Calendar className="text-secondary group-focus-within:text-primary mr-3 w-5 h-5" />
                      <input className="bg-transparent border-none focus:ring-0 w-full text-on-surface font-body outline-none" required type="date" />
                    </div>
                  </div>
                  
                  <div className="relative group">
                    <label className="block text-xs font-label uppercase tracking-widest text-secondary mb-3">Table For</label>
                    <div className="flex items-center border-b border-outline-variant/50 focus-within:border-primary transition-all py-2">
                      <Users className="text-secondary group-focus-within:text-primary mr-3 w-5 h-5" />
                      <select className="bg-transparent border-none focus:ring-0 w-full text-on-surface font-body outline-none appearance-none">
                        <option>2 Guests</option>
                        <option>3 Guests</option>
                        <option>4 Guests</option>
                        <option>5 Guests</option>
                        <option>6 Guests</option>
                        <option>7 Guests</option>
                        <option>Large Group (8+)</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="relative group">
                  <label className="block text-xs font-label uppercase tracking-widest text-secondary mb-3">Preferred Time</label>
                  <div className="flex items-center border-b border-outline-variant/50 focus-within:border-primary transition-all py-2">
                    <Clock className="text-secondary group-focus-within:text-primary mr-3 w-5 h-5" />
                    <input className="bg-transparent border-none focus:ring-0 w-full text-on-surface font-body outline-none" required type="time" />
                  </div>
                </div>

                <div className="space-y-8">
                  <div className="relative group">
                    <label className="block text-xs font-label uppercase tracking-widest text-secondary mb-3">Full Name</label>
                    <input className="w-full bg-transparent border-b border-outline-variant/50 focus:border-primary focus:ring-0 transition-all py-2 placeholder:text-outline/40" placeholder="Julian Vane" type="text" />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    <div className="relative group">
                      <label className="block text-xs font-label uppercase tracking-widest text-secondary mb-3">Email Address</label>
                      <input className="w-full bg-transparent border-b border-outline-variant/50 focus:border-primary focus:ring-0 transition-all py-2 placeholder:text-outline/40" placeholder="julian@example.com" type="email" />
                    </div>
                    <div className="relative group">
                      <label className="block text-xs font-label uppercase tracking-widest text-secondary mb-3">Phone Number</label>
                      <input className="w-full bg-transparent border-b border-outline-variant/50 focus:border-primary focus:ring-0 transition-all py-2 placeholder:text-outline/40" placeholder="+1 (555) 000-0000" type="tel" />
                    </div>
                  </div>
                  <div className="relative group">
                    <label className="block text-xs font-label uppercase tracking-widest text-secondary mb-3">Special Occasion or Requirements</label>
                    <textarea className="w-full bg-transparent border-b border-outline-variant/50 focus:border-primary focus:ring-0 transition-all py-2 placeholder:text-outline/40 resize-none" placeholder="e.g. Anniversary, Allergies, Table preference..." rows={2}></textarea>
                  </div>
                </div>

                <button className="w-full bg-gradient-to-r from-primary to-primary-container text-on-primary py-5 rounded-lg font-label uppercase tracking-[0.2em] text-sm shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all" type="submit">
                  Confirm Reservation
                </button>
                <p className="text-center text-[10px] uppercase tracking-widest text-secondary/60 mt-6">
                  By confirming, you agree to our 24-hour cancellation policy.
                </p>
              </form>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Trust & Experience Bento */}
      <section className="bg-surface py-24 px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            <motion.div 
              whileHover={{ y: -8 }}
              className="md:col-span-8 relative rounded-[2.5rem] overflow-hidden group h-[450px] shadow-2xl shadow-emerald-900/10 border border-white/20"
            >
              <img 
                alt="Wine Pouring" 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 ease-out" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBMFBgINYlj8bmQU_XuUvDZV_IzRI52ISBv_hpVXgDKqIX1MWnCljbyFn3EObJ5djKAT5GFyZxyxUO-014OcEHF02uiX_Wlw36Qyonux5jy0LcH3KJ4Mla3ddB5hgddIriDZgIamhspeCTiQj6eeuA6lPoVoniWiAHJMt9pUyiksjbkhIDiXYu2sQQm2kJtBHwiNXiU6bLpRJbCONmX4IdALIhfhieqWrphFqZsNBrKMfijFfXUhN1AMaZIHwbUCMQCkGcnS2QXsQ"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-on-surface/90 via-on-surface/20 to-transparent flex flex-col justify-end p-12">
                <span className="text-primary font-label text-[10px] uppercase tracking-[0.3em] mb-4 block">The Experience</span>
                <h3 className="text-white font-headline text-4xl mb-4 italic">Curated Cellar</h3>
                <p className="text-surface-container-low text-sm font-body max-w-sm leading-relaxed opacity-80">Access our exclusive collection of rare vintages, curated by our Master Sommelier for each evening's menu.</p>
              </div>
            </motion.div>
            
            <motion.div 
              whileHover={{ y: -8 }}
              className="md:col-span-4 bg-white/60 backdrop-blur-md p-12 rounded-[2.5rem] flex flex-col justify-between shadow-xl shadow-emerald-900/5 border border-white/40 group hover:shadow-2xl hover:shadow-primary/10 transition-all duration-500"
            >
              <div>
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500">
                  <PartyPopper className="text-primary w-7 h-7" />
                </div>
                <h3 className="font-headline text-3xl text-on-surface mb-6 italic">Gala Evenings</h3>
                <p className="text-on-surface-variant text-sm font-body leading-relaxed opacity-80">
                  Join our newsletter for exclusive invitations to our monthly Chef's Table and vertical wine tasting events.
                </p>
              </div>
              <a href="#" className="inline-flex items-center text-primary font-label text-[10px] uppercase tracking-[0.25em] mt-12 group/link font-bold">
                Learn More 
                <ArrowRight className="ml-3 w-4 h-4 group-hover/link:translate-x-2 transition-transform" />
              </a>
            </motion.div>

            <motion.div 
              whileHover={{ y: -8 }}
              className="md:col-span-4 bg-primary-container/80 backdrop-blur-md p-12 rounded-[2.5rem] text-on-primary-container shadow-xl shadow-primary/5 border border-white/20 group hover:shadow-2xl hover:shadow-primary/20 transition-all duration-500"
            >
              <div className="w-14 h-14 rounded-2xl bg-white/20 flex items-center justify-center mb-8">
                <Info className="w-7 h-7" />
              </div>
              <h3 className="font-headline text-3xl mb-6 italic">The Attire</h3>
              <p className="text-sm font-body leading-relaxed opacity-90">
                To maintain the sanctuary of our dining room, we request formal attire. Jacket preferred for gentlemen.
              </p>
            </motion.div>
          </div>
        </div>
      </section>
    </main>
  );
};
