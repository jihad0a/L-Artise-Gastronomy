import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Calendar, User, ArrowLeft, Share2, Bookmark } from 'lucide-react';
import { BLOG_POSTS } from '../constants';

export const BlogPost = () => {
  const { id } = useParams();
  const post = BLOG_POSTS.find((p) => p.id === id);

  if (!post) {
    return (
      <div className="pt-40 pb-20 text-center">
        <h1 className="text-4xl font-headline mb-4">Article Not Found</h1>
        <Link to="/blog" className="text-primary hover:underline flex items-center justify-center gap-2">
          <ArrowLeft className="w-4 h-4" /> Back to Blog
        </Link>
      </div>
    );
  }

  return (
    <main className="bg-surface min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[70vh] min-h-[500px] overflow-hidden">
        <motion.div 
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5 }}
          className="absolute inset-0"
        >
          <img 
            src={post.image} 
            alt={post.title}
            className="w-full h-full object-cover brightness-75"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/20 to-transparent"></div>
        </motion.div>

        <div className="relative z-10 h-full max-w-5xl mx-auto px-8 flex flex-col justify-end pb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col gap-6"
          >
            <Link 
              to="/blog" 
              className="inline-flex items-center gap-2 text-white/80 hover:text-white font-label text-xs uppercase tracking-widest transition-colors"
            >
              <ArrowLeft className="w-4 h-4" /> Back to Journal
            </Link>
            
            <div>
              <span className="bg-primary text-on-primary px-4 py-1 rounded-full text-[10px] font-label font-bold uppercase tracking-widest inline-block">
                {post.category}
              </span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-headline text-white leading-tight mb-8 italic">
              {post.title}
            </h1>

            <div className="flex flex-wrap items-center gap-8 text-black font-label text-[10px] uppercase tracking-widest">
              <span className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-primary" />
                {post.date}
              </span>
              <span className="flex items-center gap-2">
                <User className="w-4 h-4 text-primary" />
                {post.author}
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-20 px-8">
        <div className="max-w-3xl mx-auto">
          <div className="flex justify-between items-center mb-12 py-6 border-y border-outline-variant/20">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-headline italic text-xl">
                {post.author.charAt(0)}
              </div>
              <div>
                <span className="block text-xs font-label uppercase tracking-widest text-secondary">Written By</span>
                <span className="block font-headline text-on-surface">{post.author}</span>
              </div>
            </div>
            <div className="flex gap-4">
              <button className="p-2 rounded-full hover:bg-surface-container-high text-secondary transition-colors">
                <Share2 className="w-5 h-5" />
              </button>
              <button className="p-2 rounded-full hover:bg-surface-container-high text-secondary transition-colors">
                <Bookmark className="w-5 h-5" />
              </button>
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="prose prose-lg prose-emerald max-w-none font-body text-on-surface-variant leading-relaxed"
          >
            <div 
              className="markdown-body"
              dangerouslySetInnerHTML={{ __html: post.content }} 
            />
          </motion.div>

          <div className="mt-20 pt-12 border-t border-outline-variant/20">
            <h3 className="font-headline text-2xl mb-8">Share this story</h3>
            <div className="flex gap-4">
              {['Twitter', 'Facebook', 'LinkedIn', 'Copy Link'].map((social) => (
                <button 
                  key={social}
                  className="px-6 py-3 rounded-lg border border-outline-variant/30 font-label text-[10px] uppercase tracking-widest hover:bg-primary hover:text-on-primary hover:border-primary transition-all"
                >
                  {social}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section (Integrated) */}
      <section className="bg-surface-container-low py-24 px-8 mt-20">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-headline text-4xl mb-6 italic">Join the <span className="not-italic">Inner Circle</span></h2>
          <p className="text-secondary font-body mb-10">Receive exclusive invitations to tasting events and seasonal menu previews.</p>
          <form className="flex flex-col sm:flex-row gap-4" onSubmit={(e) => e.preventDefault()}>
            <input 
              type="email" 
              placeholder="Your email address" 
              className="flex-grow bg-white border border-outline-variant/30 px-6 py-4 rounded-lg outline-none focus:border-primary transition-colors font-body"
              required
            />
            <button className="bg-primary text-on-primary px-10 py-4 rounded-lg font-label font-bold uppercase tracking-widest text-xs hover:bg-primary-container transition-all">
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </main>
  );
};
