import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

interface FeaturedBlogProps {
  post: {
    id: number;
    title: string;
    excerpt: string;
    category: string;
    author: string;
    date: string;
    readTime: string;
    image: string;
  };
}

export default function FeaturedBlog({ post }: FeaturedBlogProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="group relative rounded-3xl overflow-hidden bg-slate-950 shadow-elevated mb-20"
    >
      <div className="absolute inset-0">
        <img 
          src={post.image} 
          alt={post.title} 
          className="w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent" />
      </div>
      
      <div className="relative p-8 md:p-16 lg:p-20 flex flex-col justify-end min-h-[500px] md:min-h-[600px]">
        <div className="max-w-4xl">
          <div className="flex flex-wrap items-center gap-4 mb-6">
            <span className="px-3 py-1 bg-primary-600 text-white text-[10px] font-bold rounded-md uppercase tracking-wider shadow-sm">
              {post.category}
            </span>
            <div className="flex items-center gap-3 text-xs font-medium text-slate-300 uppercase tracking-wider">
              <span>{post.date}</span>
              <span className="w-1 h-1 rounded-full bg-slate-500"></span>
              <span>{post.readTime}</span>
            </div>
          </div>
          
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-6 font-heading leading-[1.1] tracking-tighter">
            {post.title}
          </h2>
          
          <p className="text-lg md:text-xl text-slate-300 mb-10 line-clamp-2 md:line-clamp-none max-w-2xl font-normal leading-relaxed">
            {post.excerpt}
          </p>
          
          <div className="flex flex-wrap items-center justify-between gap-6">
            <div className="flex items-center gap-4 border-t border-slate-800 pt-6 mt-2 w-full md:w-auto md:border-none md:pt-0 md:mt-0">
              <span className="font-bold text-sm text-white uppercase tracking-wide">{post.author}</span>
            </div>
            
            <Link to={`/blog/${post.id}`} className="px-6 py-3 bg-primary-600 text-white hover:bg-primary-700 rounded-lg font-bold text-sm transition-colors flex items-center gap-2 h-11 w-full md:w-auto justify-center hover-lift shadow-sm">
              Read Article <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
