import React from 'react';
import { motion } from 'motion/react';
import { Calendar, User, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BLOG_POSTS } from '../constants';

export const Blog = () => {
  return (
    <main className="pt-32 pb-20 bg-surface">
      <div className="max-w-7xl mx-auto px-8">
        <header className="mb-20 text-center">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-primary font-label font-bold tracking-[0.3em] uppercase text-xs mb-4 block"
          >
            Insights & Stories
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-6xl font-headline text-on-surface italic"
          >
            The <span className="not-italic">Journal</span>
          </motion.h1>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {BLOG_POSTS.map((post, index) => (
            <motion.article 
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -12, scale: 1.02 }}
              viewport={{ once: true }}
              transition={{ 
                delay: index * 0.1,
                type: "spring",
                stiffness: 300,
                damping: 20
              }}
              className="group relative bg-white/60 backdrop-blur-sm p-6 rounded-[2.5rem] shadow-xl shadow-emerald-900/5 border border-white/40 hover:shadow-2xl hover:shadow-primary/10 transition-all duration-500"
            >
              <Link to={`/blog/${post.id}`} className="block">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] mb-8">
                  <img 
                    src={post.image} 
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500"></div>
                  <div className="absolute top-6 left-6">
                    <span className="bg-white/90 backdrop-blur-md text-primary px-4 py-1.5 rounded-full text-[10px] font-label font-bold uppercase tracking-widest shadow-lg">
                      {post.category}
                    </span>
                  </div>
                </div>
                
                <div className="space-y-4 px-2">
                  <div className="flex items-center gap-4 text-[10px] font-label uppercase tracking-widest text-secondary/70">
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-3 h-3 text-primary/60" />
                      {post.date}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <User className="w-3 h-3 text-primary/60" />
                      {post.author}
                    </span>
                  </div>
                  
                  <h2 className="text-2xl font-headline text-on-surface leading-snug group-hover:text-primary transition-colors duration-300 italic">
                    {post.title}
                  </h2>
                  
                  <p className="text-secondary font-light text-sm leading-relaxed line-clamp-3">
                    {post.excerpt}
                  </p>
                  
                  <div className="pt-6 border-t border-outline-variant/10 flex items-center justify-between group-hover:pt-8 transition-all duration-500">
                    <span className="text-primary font-label text-[10px] uppercase tracking-[0.2em] font-bold">Read Full Story</span>
                    <div className="w-10 h-10 rounded-full bg-primary/5 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all duration-300">
                      <ArrowRight className="w-5 h-5" />
                    </div>
                  </div>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </main>
  );
};
