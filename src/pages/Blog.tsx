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
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="group"
            >
              <Link to={`/blog/${post.id}`} className="block">
                <div className="relative aspect-[4/5] overflow-hidden rounded-2xl mb-8">
                  <img 
                    src={post.image} 
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-6 left-6">
                    <span className="bg-white/90 backdrop-blur-md text-primary px-4 py-1 rounded-full text-[10px] font-label font-bold uppercase tracking-widest">
                      {post.category}
                    </span>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div className="flex items-center gap-4 text-[10px] font-label uppercase tracking-widest text-secondary">
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-3 h-3" />
                      {post.date}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <User className="w-3 h-3" />
                      {post.author}
                    </span>
                  </div>
                  
                  <h2 className="text-2xl font-headline text-on-surface leading-snug group-hover:text-primary transition-colors">
                    {post.title}
                  </h2>
                  
                  <p className="text-secondary font-body text-sm leading-relaxed line-clamp-3">
                    {post.excerpt}
                  </p>
                  
                  <div className="pt-4 flex items-center gap-2 text-primary font-label text-xs uppercase tracking-widest group-hover:gap-4 transition-all">
                    Read Article
                    <ArrowRight className="w-4 h-4" />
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
