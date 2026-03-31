import React from 'react';
import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Clock, Send, Instagram, Twitter, Facebook } from 'lucide-react';

export const Contact = () => {
  return (
    <main className="pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 items-start">
          {/* Left Side: Info */}
          <div className="lg:col-span-5 space-y-16">
            <div className="space-y-6">
              <span className="text-primary font-label font-bold tracking-[0.2em] uppercase text-sm">Concierge</span>
              <h1 className="text-6xl font-headline leading-tight text-on-surface italic">
                Let's start a <br/><span className="not-italic">dialogue.</span>
              </h1>
              <p className="text-lg text-secondary font-light leading-relaxed max-w-md">
                Whether you're inquiring about a reservation, a private event, or simply wish to share your experience, our team is here to assist.
              </p>
            </div>

            <div className="space-y-12">
              <div className="flex items-start gap-6 group">
                <div className="bg-surface-container-high p-4 rounded-full group-hover:bg-primary group-hover:text-on-primary transition-all duration-500">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-headline text-xl text-on-surface mb-2">The Sanctuary</h4>
                  <p className="text-secondary font-light">124 Gastronomy Lane, <br/>Upper East Side, NY 10021</p>
                </div>
              </div>

              <div className="flex items-start gap-6 group">
                <div className="bg-surface-container-high p-4 rounded-full group-hover:bg-primary group-hover:text-on-primary transition-all duration-500">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-headline text-xl text-on-surface mb-2">Direct Line</h4>
                  <p className="text-secondary font-light">+1 (212) 555-0198</p>
                </div>
              </div>

              <div className="flex items-start gap-6 group">
                <div className="bg-surface-container-high p-4 rounded-full group-hover:bg-primary group-hover:text-on-primary transition-all duration-500">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-headline text-xl text-on-surface mb-2">Inquiries</h4>
                  <p className="text-secondary font-light">concierge@lartiste.com</p>
                </div>
              </div>
            </div>

            <div className="pt-12 border-t border-outline-variant/20">
              <h4 className="font-label font-bold uppercase tracking-widest text-xs text-secondary mb-6">Follow the Journey</h4>
              <div className="flex gap-6">
                <a href="#" className="text-secondary hover:text-primary transition-colors"><Instagram className="w-6 h-6" /></a>
                <a href="#" className="text-secondary hover:text-primary transition-colors"><Twitter className="w-6 h-6" /></a>
                <a href="#" className="text-secondary hover:text-primary transition-colors"><Facebook className="w-6 h-6" /></a>
              </div>
            </div>
          </div>

          {/* Right Side: Form & Map */}
          <div className="lg:col-span-7 space-y-12">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-surface-container-lowest p-10 lg:p-16 rounded-2xl shadow-xl border border-outline-variant/10"
            >
              <h3 className="text-3xl font-headline text-on-surface mb-10">Send a Message</h3>
              <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-xs font-label uppercase tracking-widest text-secondary">First Name</label>
                    <input className="w-full bg-transparent border-b border-outline-variant/50 focus:border-primary focus:ring-0 transition-all py-2 outline-none" type="text" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-label uppercase tracking-widest text-secondary">Last Name</label>
                    <input className="w-full bg-transparent border-b border-outline-variant/50 focus:border-primary focus:ring-0 transition-all py-2 outline-none" type="text" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-label uppercase tracking-widest text-secondary">Email Address</label>
                  <input className="w-full bg-transparent border-b border-outline-variant/50 focus:border-primary focus:ring-0 transition-all py-2 outline-none" type="email" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-label uppercase tracking-widest text-secondary">Subject</label>
                  <select className="w-full bg-transparent border-b border-outline-variant/50 focus:border-primary focus:ring-0 transition-all py-2 outline-none appearance-none">
                    <option>General Inquiry</option>
                    <option>Private Event</option>
                    <option>Press & Media</option>
                    <option>Careers</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-label uppercase tracking-widest text-secondary">Message</label>
                  <textarea className="w-full bg-transparent border-b border-outline-variant/50 focus:border-primary focus:ring-0 transition-all py-2 outline-none resize-none" rows={4}></textarea>
                </div>
                <button className="inline-flex items-center gap-3 bg-primary text-on-primary px-10 py-5 rounded-lg font-label font-bold uppercase tracking-widest text-sm hover:bg-primary-container transition-all shadow-lg shadow-primary/20">
                  Send Message
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="bg-surface-container-low p-10 rounded-2xl">
                <Clock className="text-primary mb-6 w-8 h-8" />
                <h4 className="font-headline text-2xl text-on-surface mb-6">Service Hours</h4>
                <div className="space-y-4 text-sm font-body text-secondary">
                  <div className="flex justify-between border-b border-outline-variant/20 pb-2">
                    <span>Tuesday — Thursday</span>
                    <span className="font-bold text-on-surface">17:30 — 22:30</span>
                  </div>
                  <div className="flex justify-between border-b border-outline-variant/20 pb-2">
                    <span>Friday — Saturday</span>
                    <span className="font-bold text-on-surface">17:00 — 23:30</span>
                  </div>
                  <div className="flex justify-between border-b border-outline-variant/20 pb-2">
                    <span>Sunday</span>
                    <span className="font-bold text-on-surface">17:00 — 21:30</span>
                  </div>
                  <div className="flex justify-between text-primary font-bold pt-2">
                    <span>Monday</span>
                    <span>Closed</span>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl overflow-hidden h-full min-h-[300px] relative group">
                <img 
                  alt="Map Location" 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuC75fRF4owhcQNuh87qx6cytRFX4OhOU_iQQWgFQo1mkETWowlf-rarpE_-rtY5luFMJy8AH7_PBCmvEXeEUMxCcVVTY98uMfdPvlEwtNCF7j1R0ep7F-8hrarqEUaq3EBfqYzO2RQFS7Urcv-ojTOtakCBH050ARQSjtoaXtpopumoMFnbDlhhgByD_u4sVaXHlE_I-xDTGqo4yGx4adIWLSXRm02dCahMts__rJf7ylDQo54y1P6UU1PWgZyDwrKUgdVXGcPfAg"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-primary/10 group-hover:bg-transparent transition-colors"></div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white p-3 rounded-full shadow-xl">
                  <MapPin className="text-primary w-6 h-6" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};
