import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

interface BlogCardProps {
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

export default function BlogCard({ post }: BlogCardProps) {
  return (
    <div className="group flex flex-col bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-elevated transition-all duration-300 h-full hover-lift">
      <div className="relative h-64 overflow-hidden bg-slate-100">
        <div className="absolute top-4 left-4 z-10">
          <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-primary-600 text-[10px] font-bold rounded-md shadow-sm uppercase tracking-wider">
            {post.category}
          </span>
        </div>
        <img 
          src={post.image} 
          alt={post.title} 
          className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
        />
      </div>
      
      <div className="p-6 md:p-8 flex flex-col flex-grow">
        <div className="flex items-center gap-3 text-[11px] font-medium text-slate-400 mb-4 uppercase tracking-wider">
          <span>{post.date}</span>
          <span className="w-1 h-1 rounded-full bg-slate-300"></span>
          <span>{post.readTime}</span>
        </div>
        
        <h3 className="text-xl font-bold text-slate-950 mb-3 font-heading leading-snug tracking-tight group-hover:text-slate-600 transition-colors line-clamp-2">
          {post.title}
        </h3>
        
        <p className="text-slate-500 text-sm mb-8 line-clamp-3 flex-grow leading-relaxed">
          {post.excerpt}
        </p>
        
        <div className="flex items-center justify-between mt-auto pt-6 border-t border-slate-100">
          <span className="text-xs font-bold text-slate-950 uppercase tracking-wide">{post.author}</span>
          <Link to={`/blog/${post.id}`} className="text-primary-600 hover:text-primary-700 font-bold text-sm flex items-center gap-1 group/link transition-colors">
            Read <ArrowRight className="w-4 h-4 transform group-hover/link:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </div>
  );
}
